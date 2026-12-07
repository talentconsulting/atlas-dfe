import { createReadStream } from 'node:fs';
import { readdir, readFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { createAccess } from './access.mjs';
import { createAuth } from './auth.mjs';
import { buildPostmanCollection, buildPostmanEnvironment } from './postman.mjs';

const appDir = fileURLToPath(new URL('.', import.meta.url));
const publicDir = join(appDir, 'public');
const dataDir = resolve(process.env.CATALOGUE_DATA_DIR || join(appDir, '..'));
const port = Number(process.env.PORT || 8080);
// The catalogue is rebuilt from disk at most this often; data only changes when the repo is pulled.
const catalogCacheMs = Number(process.env.CATALOG_CACHE_MS ?? 15000);
// GitHub URL of the catalogue repository itself, so generated files (e.g. OpenAPI specs) can link to GitHub.
let catalogueRepositoryPromise = null;

// Signing in with Keycloak when OIDC_ISSUER is set (e.g. https://id.example.com/realms/TalentSuite-Atlas). People sign
// in through the realm's atlas-viewer client, and the management API (MANAGEMENT_API_URL) says whether they may view
// this catalogue: one of the product areas they may view must keep its manifest in this catalogue's repository. Without
// OIDC_ISSUER there is no sign-in, for local use and tests. AUTH_REQUIRED=true (set in the hosted image) refuses to
// start without Keycloak, so a missing setting can't quietly publish the catalogue.
const authRequired = process.env.AUTH_REQUIRED === 'true';
const publicUrl = process.env.PUBLIC_URL || `http://localhost:${port}`;
const auth = process.env.OIDC_ISSUER
  ? createAuth({
    issuer: process.env.OIDC_ISSUER,
    internalIssuer: process.env.OIDC_INTERNAL_ISSUER,
    clientId: process.env.OIDC_CLIENT_ID || 'atlas-viewer',
    clientSecret: process.env.OIDC_CLIENT_SECRET,
    scope: process.env.OIDC_SCOPE || 'openid profile email organization',
    publicUrl
  })
  : null;
const access = auth && process.env.MANAGEMENT_API_URL
  ? createAccess({ managementApiUrl: process.env.MANAGEMENT_API_URL, catalogueRepository: () => getCatalogueRepository() })
  : null;
// Without sign-in, everything is visible, security findings included.
const OPEN = Object.freeze({ allowed: true, canSeeSecurity: true, areas: [], signedIn: false });

function send(response, { status, headers = {}, text }) {
  response.writeHead(status, { 'cache-control': 'no-store', ...(text ? { 'content-type': 'text/plain; charset=utf-8' } : {}), ...headers });
  response.end(text ?? '');
}

const page = (title, body) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} · TalentSuite Atlas</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#000a2b;color:#f4f6ff;font:16px/1.5 system-ui,sans-serif}
main{max-width:520px;padding:32px}h1{margin:0 0 12px;font-size:28px}p{color:#9ba7cc}a{color:#ff2f77}</style></head><body><main>${body}</main></body></html>`;

function sendPage(response, status, title, body) {
  response.writeHead(status, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' });
  response.end(page(title, body));
}

/**
 * Signs the visitor in, or says why they can't see the catalogue. Returns what they may see, or null once it has
 * answered the request itself (a redirect to sign in, a sign-in step, or a refusal).
 */
async function authorize(request, response, url) {
  if (!auth) return OPEN;
  if (url.pathname === '/signin-oidc') { send(response, await auth.callback(url)); return null; }
  if (url.pathname === '/auth/login') { send(response, auth.login(url)); return null; }
  if (url.pathname === '/auth/logout') { send(response, auth.logout(request)); return null; }
  if (url.pathname === '/signout-callback-oidc') {
    sendPage(response, 200, 'Signed out', '<h1>Signed out</h1><p>You have signed out of the catalogue.</p><p><a href="/auth/login">Sign in again</a></p>');
    return null;
  }
  const isApi = url.pathname.startsWith('/api/');
  const token = await auth.accessToken(request);
  if (!token) {
    if (isApi) sendJson(response, 401, { error: 'Sign in to view the catalogue' });
    else send(response, { status: 302, headers: { location: `/auth/login?returnTo=${encodeURIComponent(url.pathname + url.search)}` } });
    return null;
  }
  const permit = await access.check(token);
  if (!permit.allowed) {
    if (isApi) sendJson(response, 403, { error: 'You may not view this catalogue' });
    else sendPage(response, 403, 'No access', '<h1>You can’t view this catalogue yet</h1><p>Your account isn’t on any product area that uses this catalogue. Ask an admin of the product area to add you as one of its users, then sign in again.</p><p><a href="/auth/logout">Sign out</a> to use a different account.</p>');
    return null;
  }
  return { ...permit, signedIn: true };
}

const mimeTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.ico': 'image/x-icon',
  '.svg': 'image/svg+xml'
};

function sendJson(response, status, value) {
  const body = JSON.stringify(value);
  const headers = { 'content-type': mimeTypes['.json'], 'cache-control': 'no-store', vary: 'accept-encoding' };
  // The aggregate endpoints return a few MB of JSON that compresses ~30x.
  if (body.length > 1024 && /\bgzip\b/.test(response.req?.headers['accept-encoding'] || '')) {
    response.writeHead(status, { ...headers, 'content-encoding': 'gzip' });
    return response.end(gzipSync(body));
  }
  response.writeHead(status, headers);
  response.end(body);
}

function sendDownload(response, filename, value) {
  response.writeHead(200, {
    'content-type': mimeTypes['.json'],
    'cache-control': 'no-store',
    'content-disposition': `attachment; filename="${filename}"`
  });
  response.end(JSON.stringify(value, null, 2));
}

function repoSlug(repositoryUrl) {
  return repositoryUrl.replace(/\/$/, '').split('/').pop().replace(/\.git$/, '');
}

async function readJson(path) {
  return JSON.parse(await readFile(path, 'utf8'));
}

async function exists(path) {
  try {
    return (await stat(path)).isFile();
  } catch {
    return false;
  }
}

// A scan can produce a schema file with no tables (e.g. a web app with no database of its own);
// that isn't worth a Data schema tab.
async function hasTables(path) {
  if (!await exists(path)) return false;
  try {
    return ((await readJson(path)).tables || []).length > 0;
  } catch {
    return false;
  }
}

async function buildCatalog() {
  const manifest = await readJson(join(dataDir, 'manifest.json'));
  return Promise.all(manifest.map(async (entry) => {
    const slug = repoSlug(entry['github-repo']);
    const sourceDir = join(dataDir, slug);
    const openApiDir = join(sourceDir, 'open-api');
    let apiFiles = [];
    try {
      apiFiles = (await readdir(openApiDir))
        .filter((name) => name.endsWith('.json'))
        .sort((a, b) => a.localeCompare(b));
    } catch {}

    return {
      id: slug,
      name: slug,
      repository: entry['github-repo'],
      capabilities: {
        database: Boolean(entry.dbschema) && await hasTables(join(sourceDir, 'db-schema', 'database.schema.json')),
        databaseScanned: Boolean(entry.dbschema) && await exists(join(sourceDir, 'db-schema', 'database.schema.json')),
        messages: Boolean(entry.eventcatalog) && await exists(join(sourceDir, 'event-catalog', 'events-and-commands.json')),
        dependencies: Boolean(entry['service-dependencies']) && await exists(join(sourceDir, 'service-dependencies', 'service-dependencies.json')),
        dependencyDiagram: Boolean(entry['service-dependencies']) && await exists(join(sourceDir, 'service-dependencies', 'service-dependencies.puml')),
        openapi: Boolean(entry.specs) && apiFiles.length > 0,
        security: await exists(join(sourceDir, 'dependency-alerts', 'dependabot-alerts.json')),
        localdev: await exists(join(sourceDir, 'local-dev-config', 'local-dev-config.json')),
        journeys: await exists(join(sourceDir, 'user-journeys', 'user-journeys.json')),
        apiSecurity: await exists(join(sourceDir, 'api-security-audit', 'report.json')),
        metadata: Boolean(entry['repo-metadata']) && await exists(join(sourceDir, 'repo-metadata', 'repo-metadata.json')),
        topics: await exists(join(sourceDir, 'repo-topics', 'repo-topics.json'))
      },
      apiFiles,
      scans: Object.fromEntries(Object.entries(entry)
        .filter(([key]) => key !== 'github-repo')
        .map(([key, value]) => [key, value]))
    };
  }));
}

let catalogCache = null;

function getCatalog() {
  if (!catalogCache || Date.now() - catalogCache.builtAt > catalogCacheMs) {
    const pending = buildCatalog();
    catalogCache = { builtAt: Date.now(), pending };
    pending.catch(() => { if (catalogCache?.pending === pending) catalogCache = null; });
  }
  return catalogCache.pending;
}

// Generated data files per source, keyed by the kind used in /api/sources/:id/:kind.
const DATA_FILES = {
  database: ['db-schema', 'database.schema.json'],
  messages: ['event-catalog', 'events-and-commands.json'],
  dependencies: ['service-dependencies', 'service-dependencies.json'],
  security: ['dependency-alerts', 'dependabot-alerts.json'],
  localdev: ['local-dev-config', 'local-dev-config.json'],
  journeys: ['user-journeys', 'user-journeys.json'],
  apisecurity: ['api-security-audit', 'report.json'],
  metadata: ['repo-metadata', 'repo-metadata.json'],
  topics: ['repo-topics', 'repo-topics.json']
};

// Written by dfe-overlay/resolve-dependencies.mjs; served instead of the scanned dependencies when present.
const RESOLVED_DEPENDENCIES_FILE = ['service-dependencies', 'resolved-dependencies.json'];

async function dataFileFor(sourceDir, kind) {
  if (kind === 'dependencies') {
    const resolved = join(sourceDir, ...RESOLVED_DEPENDENCIES_FILE);
    if (await exists(resolved)) return resolved;
  }
  return join(sourceDir, ...DATA_FILES[kind]);
}

// One source's data file, or null when it is missing or unreadable.
async function readSourceFile(source, kind) {
  const file = await dataFileFor(safeChild(dataDir, source.name), kind);
  if (!await exists(file)) return null;
  try {
    return await readJson(file);
  } catch {
    return null;
  }
}

// Everything the home dashboard's tabs need, in one response instead of one request per source and tab.
async function buildDashboard(catalog) {
  return Promise.all(catalog.map(async (source) => {
    const [security, apiSecurity, metadata, topics, database] = await Promise.all([
      readSourceFile(source, 'security'),
      readSourceFile(source, 'apisecurity'),
      source.capabilities.metadata ? readSourceFile(source, 'metadata') : null,
      readSourceFile(source, 'topics'),
      source.capabilities.databaseScanned ? readSourceFile(source, 'database') : null
    ]);
    return { id: source.id, security, apiSecurity, metadata, topics: topics?.topics ?? null, database };
  }));
}

// Every source's dependencies, events/commands and topics, shared by the landscape and topics pages.
async function buildLandscapeData(catalog) {
  return Promise.all(catalog.map(async (source) => {
    const [dependencies, messages, topics] = await Promise.all([
      source.capabilities.dependencies ? readSourceFile(source, 'dependencies') : null,
      source.capabilities.messages ? readSourceFile(source, 'messages') : null,
      readSourceFile(source, 'topics')
    ]);
    return { id: source.id, dependencies, messages, topics: topics?.topics ?? null };
  }));
}

async function sourceById(id) {
  const catalog = await getCatalog();
  const source = catalog.find((item) => item.id === id);
  if (!source) throw Object.assign(new Error('Unknown source'), { statusCode: 404 });
  return source;
}

async function readSpecFiles(sourceDir, apiFiles) {
  return Promise.all(apiFiles.map(async (name) => ({ name, spec: await readJson(safeChild(join(sourceDir, 'open-api'), name)) })));
}

function safeChild(base, ...parts) {
  const target = resolve(base, ...parts);
  if (target !== base && !target.startsWith(`${base}${sep}`)) {
    throw Object.assign(new Error('Invalid path'), { statusCode: 400 });
  }
  return target;
}

// CATALOGUE_REPOSITORY_URL wins, then Render's repository slug, then the data checkout's origin remote;
// null when none is known.
async function readCatalogueRepository() {
  if (process.env.CATALOGUE_REPOSITORY_URL) return process.env.CATALOGUE_REPOSITORY_URL.replace(/\/$/, '');
  // Render deploys without a .git directory but sets the source repository as owner/name.
  if (process.env.RENDER_GIT_REPO_SLUG) return `https://github.com/${process.env.RENDER_GIT_REPO_SLUG}`;
  try {
    const config = await readFile(join(dataDir, '.git', 'config'), 'utf8');
    const origin = config.match(/\[remote "origin"\][^[]*?url\s*=\s*(\S+)/)?.[1];
    const match = origin?.match(/github\.com[:/]([^/\s]+\/[^/\s]+?)(?:\.git)?$/);
    return match ? `https://github.com/${match[1]}` : null;
  } catch {
    return null;
  }
}

function getCatalogueRepository() {
  catalogueRepositoryPromise ??= readCatalogueRepository();
  return catalogueRepositoryPromise;
}

async function handleApi(request, response, url, permit = OPEN) {
  if (url.pathname === '/api/me') {
    return sendJson(response, 200, { signedIn: permit.signedIn, canSeeSecurity: permit.canSeeSecurity, areas: permit.areas });
  }
  if (url.pathname === '/api/catalog') {
    const sources = await getCatalog();
    return sendJson(response, 200, {
      sources: permit.canSeeSecurity ? sources : sources.map(withoutSecurity),
      catalogueRepository: await getCatalogueRepository()
    });
  }
  if (url.pathname === '/api/dashboard') {
    const sources = await buildDashboard(await getCatalog());
    return sendJson(response, 200, { sources: permit.canSeeSecurity ? sources : sources.map((source) => ({ ...source, security: null, apiSecurity: null })) });
  }
  if (url.pathname === '/api/landscape') {
    return sendJson(response, 200, { sources: await buildLandscapeData(await getCatalog()) });
  }

  const diagramMatch = url.pathname.match(/^\/api\/sources\/([^/]+)\/dependency-diagram$/);
  if (diagramMatch) {
    const source = await sourceById(decodeURIComponent(diagramMatch[1]));
    const file = join(safeChild(dataDir, source.name), 'service-dependencies', 'service-dependencies.puml');
    if (!await exists(file)) return sendJson(response, 404, { error: 'PlantUML diagram is unavailable' });
    response.writeHead(200, { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' });
    return createReadStream(file).pipe(response);
  }

  const postmanMatch = url.pathname.match(/^\/api\/sources\/([^/]+)\/(postman-collection|postman-environment)$/);
  if (postmanMatch) {
    const source = await sourceById(decodeURIComponent(postmanMatch[1]));
    if (!source.apiFiles.length) return sendJson(response, 404, { error: 'No OpenAPI specs available for this source' });
    const sourceDir = safeChild(dataDir, source.name);
    const specFiles = await readSpecFiles(sourceDir, source.apiFiles);
    if (postmanMatch[2] === 'postman-collection') {
      return sendDownload(response, `${source.name}.postman_collection.json`, buildPostmanCollection(source.name, specFiles));
    }
    const localDevFile = join(sourceDir, 'local-dev-config', 'local-dev-config.json');
    const localDevConfig = await exists(localDevFile) ? await readJson(localDevFile) : null;
    return sendDownload(response, `${source.name}.postman_environment.json`, buildPostmanEnvironment(source.name, specFiles, localDevConfig));
  }

  const match = url.pathname.match(/^\/api\/sources\/([^/]+)\/(database|messages|dependencies|openapi|security|localdev|journeys|apisecurity|metadata|topics)$/);
  if (!match) return sendJson(response, 404, { error: 'Not found' });

  const [, id, kind] = match;
  // Security findings are only for the area's security viewers.
  if (SECURITY_KINDS.has(kind) && !permit.canSeeSecurity) return sendJson(response, 404, { error: `${kind} data is unavailable` });
  const source = await sourceById(decodeURIComponent(id));
  const sourceDir = safeChild(dataDir, source.name);
  let file = DATA_FILES[kind] ? await dataFileFor(sourceDir, kind) : null;
  if (kind === 'openapi') {
    const requested = url.searchParams.get('file');
    if (!requested || !source.apiFiles.includes(requested)) {
      return sendJson(response, 400, { error: 'Select a valid OpenAPI file' });
    }
    file = safeChild(join(sourceDir, 'open-api'), requested);
  }

  if (!await exists(file)) return sendJson(response, 404, { error: `${kind} data is unavailable` });
  return sendJson(response, 200, await readJson(file));
}

const SECURITY_KINDS = new Set(['security', 'apisecurity']);

/** A catalogue entry that doesn't say whether security findings exist. */
const withoutSecurity = (source) => ({ ...source, capabilities: { ...source.capabilities, security: false, apiSecurity: false } });

function isAppRoute(pathname) {
  return pathname === '/' || pathname === '/landscape' || pathname === '/repositories' || pathname === '/topics' || pathname === '/test-data' || pathname === '/service' || pathname.startsWith('/service/');
}

async function serveStatic(response, pathname) {
  const requested = isAppRoute(pathname) ? 'index.html' : decodeURIComponent(pathname.slice(1));
  const file = safeChild(publicDir, normalize(requested));
  if (!await exists(file)) {
    response.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
    return response.end('Not found');
  }
  response.writeHead(200, {
    'content-type': mimeTypes[extname(file)] || 'application/octet-stream',
    'cache-control': 'no-cache'
  });
  createReadStream(file).pipe(response);
}

export const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url, `http://${request.headers.host || 'localhost'}`);
    const permit = await authorize(request, response, url);
    if (!permit) return;
    if (url.pathname.startsWith('/api/')) await handleApi(request, response, url, permit);
    else await serveStatic(response, url.pathname);
  } catch (error) {
    console.error(error);
    sendJson(response, error.statusCode || 500, { error: error.statusCode ? error.message : 'Unable to read catalogue data' });
  }
});

if (authRequired && !(auth && access)) {
  console.error('AUTH_REQUIRED is set but OIDC_ISSUER or MANAGEMENT_API_URL is missing — refusing to serve the catalogue without sign-in');
  process.exit(1);
}

if (process.env.NODE_ENV !== 'test') {
  server.listen(port, '0.0.0.0', () => {
    console.log(`TalentSuite Atlas viewer listening on http://0.0.0.0:${port}`);
    console.log(`Reading catalogue data from ${dataDir}`);
    console.log(auth
      ? `Signing in with Keycloak (${process.env.OIDC_ISSUER}); access decided by ${process.env.MANAGEMENT_API_URL}`
      : 'No sign-in — set OIDC_ISSUER and MANAGEMENT_API_URL to require Keycloak');
  });
}

import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { createServer as createHttpServer, request } from 'node:http';
import { createServer } from 'node:net';
import { after, before, describe, test } from 'node:test';

// The tests read a small fixed catalogue (test/fixtures/catalogue), never the live one, so a merged
// catalogue pull request can't break them. See test/fixtures/README.md for what each repository covers.
const fixtures = new URL('./fixtures/catalogue/', import.meta.url);
process.env.NODE_ENV = 'test';
process.env.CATALOGUE_DATA_DIR = fixtures.pathname;
process.env.CATALOGUE_REPOSITORY_URL = 'https://github.com/example/atlas-fixtures';
const { server } = await import('../server.mjs');
const fixture = async (path) => JSON.parse(await readFile(new URL(path, fixtures), 'utf8'));
let baseUrl;
const get = (path, options) => fetch(`${baseUrl}${path}`, options);
const getJson = async (path) => (await get(path)).json();
const source = async (id) => (await getJson('/api/catalog')).sources.find((item) => item.id === id);

before(async () => {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  server.closeAllConnections();
  await new Promise((resolve) => server.close(resolve));
});

describe('catalogue', () => {
  test('lists every manifest repository in manifest order, keyed by repository name', async () => {
    const manifest = await fixture('manifest.json');
    const body = await getJson('/api/catalog');
    assert.deepEqual(body.sources.map((item) => item.id), manifest.map((entry) => entry['github-repo'].split('/').pop()));
    assert.equal(body.catalogueRepository, 'https://github.com/example/atlas-fixtures');
    const commitments = body.sources.find((item) => item.id === 'das-commitments');
    assert.equal(commitments.repository, 'https://github.com/SkillsFundingAgency/das-commitments');
    assert.deepEqual(commitments.apiFiles, ['ApprenticeshipController.openapi.json', 'CohortController.openapi.json']);
  });

  test('reports what each repository has, from the files present', async () => {
    const capabilities = Object.fromEntries((await getJson('/api/catalog')).sources.map((item) => [item.id, item.capabilities]));
    assert.deepEqual(capabilities['das-commitments'], {
      database: true, databaseScanned: true, messages: true, dependencies: true, dependencyDiagram: true, openapi: true,
      security: true, localdev: true, journeys: false, apiSecurity: true, metadata: true, topics: true
    });
    assert.equal(capabilities['das-courses-api'].messages, false, 'no event catalogue');
    assert.equal(capabilities['das-learning'].security, false, 'no Dependabot data');
    assert.equal(capabilities['das-admin-roatp-web'].journeys, true);
    assert.ok(Object.values(capabilities['das-not-yet-scanned']).every((value) => value === false), 'nothing generated yet');
  });

  test('a schema scan with no tables counts as scanned, but gives no Data schema tab', async () => {
    const payments = await source('das-payments-v2-common');
    assert.equal(payments.capabilities.database, false);
    assert.equal(payments.capabilities.databaseScanned, true);
  });
});

describe('per-repository data', () => {
  test('database returns the generated schema', async () => {
    const response = await get('/api/sources/das-commitments/database');
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), await fixture('das-commitments/db-schema/database.schema.json'));
  });

  test('messages returns the event catalogue', async () => {
    const body = await getJson('/api/sources/das-commitments/messages');
    assert.equal(body.events.length, 6);
    assert.equal(body.commands.length, 6);
  });

  test('dependencies prefers the APIM-resolved file when present', async () => {
    const body = await getJson('/api/sources/das-commitments/dependencies');
    assert.deepEqual(body, await fixture('das-commitments/service-dependencies/resolved-dependencies.json'));
    assert.ok(body.resolution);
    assert.ok(body.dependencies.some((dependency) => dependency.targetRepo === 'das-courses-api' && dependency.via?.area === 'Approvals'));
  });

  test('the dependency diagram returns the PlantUML source', async () => {
    const response = await get('/api/sources/das-commitments/dependency-diagram');
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), /^text\/plain/);
    assert.match(await response.text(), /@startuml/);
  });

  for (const [kind, repo, file] of [
    ['localdev', 'das-commitments', 'local-dev-config/local-dev-config.json'],
    ['journeys', 'das-admin-roatp-web', 'user-journeys/user-journeys.json'],
    ['security', 'das-courses-api', 'dependency-alerts/dependabot-alerts.json'],
    ['apisecurity', 'das-commitments', 'api-security-audit/report.json'],
    ['metadata', 'das-commitments', 'repo-metadata/repo-metadata.json'],
    ['topics', 'das-commitments', 'repo-topics/repo-topics.json']
  ]) {
    test(`${kind} returns ${file}`, async () => {
      const response = await get(`/api/sources/${repo}/${kind}`);
      assert.equal(response.status, 200);
      assert.deepEqual(await response.json(), await fixture(`${repo}/${file}`));
    });
  }

  test('a kind of data the repository has no file for is a 404', async () => {
    assert.equal((await get('/api/sources/das-learning/security')).status, 404);
    assert.equal((await get('/api/sources/das-not-yet-scanned/database')).status, 404);
  });

  test('an unknown repository or kind is a 404', async () => {
    assert.equal((await get('/api/sources/does-not-exist/database')).status, 404);
    assert.equal((await get('/api/sources/das-commitments/not-a-kind')).status, 404);
    assert.equal((await get('/api/nothing-here')).status, 404);
  });
});

describe('OpenAPI', () => {
  test('returns a catalogued spec', async () => {
    const response = await get(`/api/sources/das-commitments/openapi?file=${encodeURIComponent('CohortController.openapi.json')}`);
    assert.equal(response.status, 200);
    assert.ok((await response.json()).paths['/api/cohorts']);
  });

  test('refuses files that are not catalogued specs', async () => {
    for (const file of ['../manifest.json', '../../server.mjs', 'Missing.openapi.json', '']) {
      assert.equal((await get(`/api/sources/das-commitments/openapi?file=${encodeURIComponent(file)}`)).status, 400, file);
    }
    assert.equal((await get('/api/sources/das-commitments/openapi')).status, 400);
  });

  test('Postman collection and environment download as files, built from every spec', async () => {
    const collection = await get('/api/sources/das-commitments/postman-collection');
    assert.equal(collection.status, 200);
    assert.match(collection.headers.get('content-disposition'), /attachment; filename="das-commitments\.postman_collection\.json"/);
    const body = await collection.json();
    assert.equal(body.info.name, 'das-commitments');
    assert.equal(body.item.length, 2, 'one folder per spec');
    const environment = await get('/api/sources/das-commitments/postman-environment');
    assert.equal(environment.status, 200);
    assert.ok(Array.isArray((await environment.json()).values));
  });

  test('Postman downloads are a 404 without specs', async () => {
    assert.equal((await get('/api/sources/das-payments-v2-common/postman-collection')).status, 404);
  });
});

describe('pages that read every repository', () => {
  test('the dashboard has every tab\'s data for every repository', async () => {
    const catalog = await getJson('/api/catalog');
    const body = await getJson('/api/dashboard');
    assert.deepEqual(body.sources.map((item) => item.id), catalog.sources.map((item) => item.id));
    for (const item of body.sources) assert.deepEqual(Object.keys(item).sort(), ['apiSecurity', 'database', 'id', 'metadata', 'security', 'topics']);
    const byId = Object.fromEntries(body.sources.map((item) => [item.id, item]));
    assert.equal(byId['das-commitments'].database.tables.length, (await fixture('das-commitments/db-schema/database.schema.json')).tables.length);
    assert.deepEqual(byId['das-payments-v2-common'].database.tables, [], 'scanned but empty');
    assert.equal(byId['das-not-yet-scanned'].database, null, 'never scanned');
    assert.equal(byId['das-learning'].security, null);
    assert.deepEqual(byId['das-commitments'].topics, (await fixture('das-commitments/repo-topics/repo-topics.json')).topics);
  });

  test('the landscape has dependencies, messages and topics for every repository that has them', async () => {
    const catalog = await getJson('/api/catalog');
    const body = await getJson('/api/landscape');
    assert.equal(body.sources.length, catalog.sources.length);
    for (const item of catalog.sources) {
      const entry = body.sources.find((candidate) => candidate.id === item.id);
      assert.equal(entry.dependencies !== null, item.capabilities.dependencies, item.id);
      assert.equal(entry.messages !== null, item.capabilities.messages, item.id);
    }
  });

  test('JSON is gzipped when the client accepts it', async () => {
    const headers = await new Promise((resolve, reject) => {
      request(`${baseUrl}/api/landscape`, { headers: { 'accept-encoding': 'gzip' } }, (response) => { response.resume(); resolve(response.headers); }).on('error', reject).end();
    });
    assert.equal(headers['content-encoding'], 'gzip');
  });
});

describe('pages and static files', () => {
  test('every page address serves the app', async () => {
    const index = await readFile(new URL('../public/index.html', import.meta.url), 'utf8');
    for (const path of ['/', '/landscape', '/topics', '/test-data', '/service', '/service/das-commitments']) {
      const response = await get(path);
      assert.equal(response.status, 200, path);
      assert.equal(await response.text(), index, path);
    }
  });

  test('scripts are served as JavaScript, including the modules under js/', async () => {
    for (const path of ['/app.js', '/js/model.js', '/js/views/database.js', '/testdata.js']) {
      const response = await get(path);
      assert.equal(response.status, 200, path);
      assert.match(response.headers.get('content-type'), /^text\/javascript/, path);
    }
  });

  test('a missing file is a 404, and paths outside the app are refused', async () => {
    assert.equal((await get('/no-such-file.js')).status, 404);
    assert.equal((await get('/..%2Fserver.mjs')).status, 400);
    // The URL parser resolves %2E%2E itself, so this lands inside public/ and simply isn't found.
    const dotted = await get('/%2E%2E/%2E%2E/manifest.json');
    assert.equal(dotted.status, 404);
    assert.doesNotMatch(await dotted.text(), /github-repo/, 'the manifest must not be served');
  });
});

// Login settings are read at start-up, so these run the server in its own process.
async function freePort() {
  const probe = createServer();
  await new Promise((resolve) => probe.listen(0, '127.0.0.1', resolve));
  const { port } = probe.address();
  await new Promise((resolve) => probe.close(resolve));
  return port;
}

async function startServer(env) {
  const port = await freePort();
  const child = spawn(process.execPath, [new URL('../server.mjs', import.meta.url).pathname], {
    env: { ...process.env, NODE_ENV: 'production', CATALOGUE_DATA_DIR: fixtures.pathname, PORT: String(port), ...env },
    stdio: ['ignore', 'pipe', 'pipe']
  });
  await new Promise((resolve, reject) => {
    child.stdout.on('data', (chunk) => { if (String(chunk).includes('listening')) resolve(); });
    child.on('exit', (code) => reject(new Error(`server exited with ${code}`)));
  });
  return { url: `http://127.0.0.1:${port}`, stop: () => child.kill() };
}

// Stands in for Keycloak and the management API. The authorisation code is the user's name; each user may view the
// product areas listed for them.
async function fakeIdentity(areasFor) {
  const server = createHttpServer(async (request, response) => {
    const url = new URL(request.url, 'http://fake');
    const json = (status, value) => { response.writeHead(status, { 'content-type': 'application/json' }); response.end(JSON.stringify(value)); };
    if (url.pathname === '/realms/atlas/protocol/openid-connect/token') {
      let body = '';
      for await (const chunk of request) body += chunk;
      const form = new URLSearchParams(body);
      fake.tokenRequests.push(Object.fromEntries(form));
      return json(200, { access_token: `token-${form.get('code')}`, id_token: 'id', refresh_token: 'refresh', expires_in: 300, refresh_expires_in: 1800 });
    }
    if (url.pathname === '/api/me/catalogues') {
      const user = (request.headers.authorization || '').replace(/^Bearer token-/, '');
      if (!(user in areasFor)) return json(401, {});
      return json(200, { organizations: [{ id: 'dfe', name: 'DfE', productAreas: areasFor[user] }] });
    }
    return json(404, {});
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const fake = { url: `http://127.0.0.1:${server.address().port}`, tokenRequests: [], stop: () => server.close() };
  return fake;
}

describe('signing in with Keycloak', () => {
  const FIXTURES_REPO = 'https://github.com/example/atlas-fixtures';
  const area = (manifestUrl, canSeeSecurity = false) => ({ id: 'a', name: 'Apprenticeships', manifestUrl, canSeeSecurity });
  let identity;
  let app;

  before(async () => {
    identity = await fakeIdentity({
      reader: [area(`${FIXTURES_REPO}/blob/main/manifest.json`)],
      security: [area('https://github.com/Example/Atlas-Fixtures/blob/main/manifest.json', true)],
      elsewhere: [area('https://github.com/example/another-catalogue/blob/main/manifest.json', true)],
      nobody: []
    });
    app = await startServer({
      OIDC_ISSUER: `${identity.url}/realms/atlas`,
      MANAGEMENT_API_URL: identity.url,
      PUBLIC_URL: 'https://viewer.example.com',
      CATALOGUE_REPOSITORY_URL: FIXTURES_REPO,
      AUTH_REQUIRED: 'true',
      // Left over from Basic Auth: no longer read.
      AUTH_PASSWORD: 'old-password'
    });
  });

  after(() => { app?.stop(); identity?.stop(); });

  const get = (path, cookie, extra = {}) => fetch(`${app.url}${path}`, { redirect: 'manual', headers: { ...(cookie ? { cookie } : {}), ...extra } });

  async function signIn(user, returnTo = '/') {
    const login = await get(`/auth/login?returnTo=${encodeURIComponent(returnTo)}`);
    assert.equal(login.status, 302);
    const keycloak = new URL(login.headers.get('location'));
    assert.equal(keycloak.origin + keycloak.pathname, `${identity.url}/realms/atlas/protocol/openid-connect/auth`);
    assert.equal(keycloak.searchParams.get('client_id'), 'atlas-viewer');
    assert.equal(keycloak.searchParams.get('redirect_uri'), 'https://viewer.example.com/signin-oidc');
    assert.equal(keycloak.searchParams.get('code_challenge_method'), 'S256');
    const back = await get(`/signin-oidc?code=${user}&state=${keycloak.searchParams.get('state')}`);
    assert.equal(back.status, 302);
    assert.equal(back.headers.get('location'), returnTo);
    return back.headers.get('set-cookie').split(';')[0];
  }

  test('someone not signed in is sent to Keycloak, and the API refuses them; a password no longer gets in', async () => {
    const page = await get('/service/das-commitments');
    assert.equal(page.status, 302);
    assert.equal(page.headers.get('location'), '/auth/login?returnTo=%2Fservice%2Fdas-commitments');
    assert.equal((await get('/api/catalog')).status, 401);
    const basic = { authorization: `Basic ${Buffer.from('admin:old-password').toString('base64')}` };
    assert.equal((await get('/api/catalog', null, basic)).status, 401);
    assert.equal((await get('/app.js')).status, 302, 'the app itself too');
  });

  test("a user of an area using this catalogue sees it, but not its security findings", async () => {
    const cookie = await signIn('reader', '/landscape');
    assert.equal((await get('/landscape', cookie)).status, 200);
    assert.deepEqual(await (await get('/api/me', cookie)).json(), { signedIn: true, canSeeSecurity: false, areas: ['DfE / Apprenticeships'] });
    const { sources } = await (await get('/api/catalog', cookie)).json();
    assert.ok(sources.length > 0);
    assert.ok(sources.every((source) => !source.capabilities.security && !source.capabilities.apiSecurity));
    assert.equal((await get('/api/sources/das-commitments/security', cookie)).status, 404);
    assert.equal((await get('/api/sources/das-commitments/apisecurity', cookie)).status, 404);
    assert.equal((await get('/api/sources/das-commitments/database', cookie)).status, 200);
    const dashboard = await (await get('/api/dashboard', cookie)).json();
    assert.ok(dashboard.sources.every((source) => source.security === null && source.apiSecurity === null));
  });

  test("the area's security viewers see the security findings too", async () => {
    const cookie = await signIn('security');
    assert.equal((await (await get('/api/me', cookie)).json()).canSeeSecurity, true);
    const { sources } = await (await get('/api/catalog', cookie)).json();
    assert.equal(sources.find((source) => source.id === 'das-commitments').capabilities.security, true);
    assert.equal((await get('/api/sources/das-commitments/security', cookie)).status, 200);
  });

  test('someone whose areas use other catalogues, or none, is turned away', async () => {
    for (const user of ['elsewhere', 'nobody']) {
      const cookie = await signIn(user);
      const page = await get('/', cookie);
      assert.equal(page.status, 403);
      assert.match(await page.text(), /can’t view this catalogue/);
      assert.equal((await get('/api/catalog', cookie)).status, 403);
    }
  });

  test('signing out ends the session here and in Keycloak', async () => {
    const cookie = await signIn('reader');
    const out = await get('/auth/logout', cookie);
    assert.equal(out.status, 302);
    const keycloak = new URL(out.headers.get('location'));
    assert.equal(keycloak.pathname, '/realms/atlas/protocol/openid-connect/logout');
    assert.equal(keycloak.searchParams.get('post_logout_redirect_uri'), 'https://viewer.example.com/signout-callback-oidc');
    assert.match(out.headers.get('set-cookie'), /Max-Age=0/);
    assert.equal((await get('/api/catalog', cookie)).status, 401);
    assert.equal((await get('/signout-callback-oidc')).status, 200);
  });

  test('a sign-in that Keycloak never started is refused', async () => {
    assert.equal((await get('/signin-oidc?code=reader&state=made-up')).status, 400);
  });
});

describe('without sign-in', () => {
  test('the viewer is open, for local use and tests', async () => {
    const app = await startServer({});
    try {
      assert.equal((await fetch(`${app.url}/api/catalog`)).status, 200);
      assert.deepEqual(await (await fetch(`${app.url}/api/me`)).json(), { signedIn: false, canSeeSecurity: true, areas: [] });
    } finally {
      app.stop();
    }
  });

  test('refuses to start when sign-in is required but Keycloak or the management API is not set', () => {
    for (const env of [{}, { OIDC_ISSUER: 'https://id.example.com/realms/atlas' }]) {
      const result = spawnSync(process.execPath, [new URL('../server.mjs', import.meta.url).pathname], {
        env: { ...process.env, NODE_ENV: 'production', AUTH_REQUIRED: 'true', OIDC_ISSUER: '', MANAGEMENT_API_URL: '', PORT: '0', ...env },
        encoding: 'utf8',
        timeout: 10000
      });
      assert.equal(result.status, 1);
      assert.match(result.stderr, /refusing to serve the catalogue without sign-in/);
    }
  });
});

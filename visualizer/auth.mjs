import { createHash, randomBytes } from 'node:crypto';

// Signing in with Keycloak (OpenID Connect authorisation code flow with PKCE), done by the viewer's server so the
// browser never holds a token: it gets an HttpOnly session cookie, and the server adds the user's access token when
// it asks the management API which catalogues they may see.
//
// The paths match the realm's atlas-viewer client in talentsuite-id: {base}/signin-oidc and {base}/signout-callback-oidc.

const COOKIE = 'atlas_viewer_session';
const LOGIN_TIMEOUT_MS = 10 * 60 * 1000;
const REFRESH_EARLY_MS = 30 * 1000;

const base64url = (buffer) => buffer.toString('base64url');
const trimSlash = (url) => url.replace(/\/+$/, '');

/** Only paths on this site, so a crafted returnTo can't send the user elsewhere after signing in. */
export const safeReturnTo = (value) => (typeof value === 'string' && /^\/(?![/\\])/.test(value) ? value : '/');

export function createAuth({ issuer, internalIssuer, clientId, clientSecret, scope, publicUrl, now = Date.now, fetchImpl = fetch }) {
  const browserIssuer = trimSlash(issuer);
  const serverIssuer = trimSlash(internalIssuer || issuer);
  const redirectUri = new URL('/signin-oidc', publicUrl).href;
  const postLogoutUri = new URL('/signout-callback-oidc', publicUrl).href;
  const secureCookie = new URL(publicUrl).protocol === 'https:';
  const pending = new Map();   // state -> { verifier, returnTo, createdAt }
  const sessions = new Map();  // session id -> { accessToken, refreshToken, idToken, expiresAt, refreshExpiresAt, refreshing }

  const cookie = (value, maxAgeSeconds) =>
    `${COOKIE}=${value}; Path=/; HttpOnly; SameSite=Lax${secureCookie ? '; Secure' : ''}; Max-Age=${maxAgeSeconds}`;

  function sessionIdFrom(request) {
    const match = (request.headers.cookie || '').split(';').map((part) => part.trim()).find((part) => part.startsWith(`${COOKIE}=`));
    return match ? match.slice(COOKIE.length + 1) : null;
  }

  async function tokenRequest(params) {
    const body = new URLSearchParams({ client_id: clientId, ...params });
    if (clientSecret) body.set('client_secret', clientSecret);
    const response = await fetchImpl(`${serverIssuer}/protocol/openid-connect/token`, {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded', accept: 'application/json' },
      body
    });
    if (!response.ok) throw new Error(`Keycloak refused the token request (${response.status})`);
    return response.json();
  }

  function store(session, tokens) {
    session.accessToken = tokens.access_token;
    session.refreshToken = tokens.refresh_token ?? session.refreshToken;
    session.idToken = tokens.id_token ?? session.idToken;
    session.expiresAt = now() + (tokens.expires_in ?? 60) * 1000;
    session.refreshExpiresAt = tokens.refresh_expires_in ? now() + tokens.refresh_expires_in * 1000 : Infinity;
  }

  function sweep() {
    const time = now();
    for (const [state, login] of pending) if (time - login.createdAt > LOGIN_TIMEOUT_MS) pending.delete(state);
    for (const [id, session] of sessions) if (session.refreshExpiresAt < time) sessions.delete(id);
  }

  return {
    /** GET /auth/login?returnTo=/path: off to Keycloak's sign-in page. */
    login(url) {
      sweep();
      const state = base64url(randomBytes(24));
      const verifier = base64url(randomBytes(32));
      pending.set(state, { verifier, returnTo: safeReturnTo(url.searchParams.get('returnTo')), createdAt: now() });
      const target = new URL(`${browserIssuer}/protocol/openid-connect/auth`);
      target.search = new URLSearchParams({
        response_type: 'code',
        client_id: clientId,
        redirect_uri: redirectUri,
        scope,
        state,
        code_challenge: base64url(createHash('sha256').update(verifier).digest()),
        code_challenge_method: 'S256'
      }).toString();
      return { status: 302, headers: { location: target.href } };
    },

    /** GET /signin-oidc?code&state: back from Keycloak; swap the code for tokens and start a session. */
    async callback(url) {
      const state = url.searchParams.get('state');
      const login = state ? pending.get(state) : null;
      if (state) pending.delete(state);
      if (url.searchParams.get('error')) {
        return { status: 400, text: `Sign-in failed: ${url.searchParams.get('error_description') || url.searchParams.get('error')}` };
      }
      if (!login || now() - login.createdAt > LOGIN_TIMEOUT_MS) {
        return { status: 400, text: 'This sign-in link has expired. Open the viewer again to sign in.' };
      }
      const tokens = await tokenRequest({
        grant_type: 'authorization_code',
        code: url.searchParams.get('code') || '',
        redirect_uri: redirectUri,
        code_verifier: login.verifier
      });
      const id = base64url(randomBytes(32));
      const session = {};
      store(session, tokens);
      sessions.set(id, session);
      return { status: 302, headers: { location: login.returnTo, 'set-cookie': cookie(id, 60 * 60 * 10) } };
    },

    /** GET /auth/logout: end the session here and in Keycloak. */
    logout(request) {
      const id = sessionIdFrom(request);
      const session = id ? sessions.get(id) : null;
      if (id) sessions.delete(id);
      const target = new URL(`${browserIssuer}/protocol/openid-connect/logout`);
      target.search = new URLSearchParams({
        client_id: clientId,
        post_logout_redirect_uri: postLogoutUri,
        ...(session?.idToken ? { id_token_hint: session.idToken } : {})
      }).toString();
      return { status: 302, headers: { location: target.href, 'set-cookie': cookie('', 0) } };
    },

    /**
     * The signed-in user's access token, refreshed first when it's about to expire, or null when they aren't
     * signed in (any more). Refresh tokens are single-use in this realm, so concurrent requests share one refresh.
     */
    async accessToken(request) {
      const id = sessionIdFrom(request);
      const session = id ? sessions.get(id) : null;
      if (!session) return null;
      if (session.expiresAt - REFRESH_EARLY_MS > now()) return session.accessToken;
      if (!session.refreshToken || session.refreshExpiresAt <= now()) {
        sessions.delete(id);
        return null;
      }
      session.refreshing ??= tokenRequest({ grant_type: 'refresh_token', refresh_token: session.refreshToken })
        .then((tokens) => { store(session, tokens); return session.accessToken; })
        .catch(() => { sessions.delete(id); return null; })
        .finally(() => { session.refreshing = null; });
      return session.refreshing;
    }
  };
}

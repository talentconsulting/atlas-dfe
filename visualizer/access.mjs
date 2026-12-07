// Who may view this catalogue. The management API decides: it lists the product areas whose catalogues the signed-in
// user may view (GET /api/me/catalogues, with their token), and this viewer serves its catalogue to them only if one
// of those areas' manifests lives in this catalogue's repository. Security findings need the user to be one of that
// area's security viewers.

const CACHE_MS = 60 * 1000;

/** "https://github.com/Owner/Repo/blob/main/manifest.json" or "https://github.com/owner/repo" → "owner/repo". */
export function repositoryOf(url) {
  const match = String(url || '').match(/^https:\/\/github\.com\/([^/\s]+)\/([^/\s?#]+)/i);
  return match ? `${match[1]}/${match[2].replace(/\.git$/i, '')}`.toLowerCase() : null;
}

/**
 * The user's access to the catalogue in `catalogueRepository`, from the management API's answer:
 * { allowed, canSeeSecurity, areas: ["Organisation / Area", …] }.
 */
export function accessFrom(catalogues, catalogueRepository) {
  const repository = repositoryOf(catalogueRepository);
  const areas = (catalogues?.organizations || []).flatMap((organization) => (organization.productAreas || [])
    .filter((area) => repository && repositoryOf(area.manifestUrl) === repository)
    .map((area) => ({ name: `${organization.name} / ${area.name}`, canSeeSecurity: Boolean(area.canSeeSecurity) })));
  return {
    allowed: areas.length > 0,
    canSeeSecurity: areas.some((area) => area.canSeeSecurity),
    areas: areas.map((area) => area.name)
  };
}

const NONE = Object.freeze({ allowed: false, canSeeSecurity: false, areas: [] });

export function createAccess({ managementApiUrl, catalogueRepository, now = Date.now, fetchImpl = fetch }) {
  const cache = new Map();   // access token -> { access, at }

  return {
    /** What the holder of `accessToken` may see. Throws if the management API can't say. */
    async check(accessToken) {
      const time = now();
      for (const [token, entry] of cache) if (time - entry.at > CACHE_MS) cache.delete(token);
      const cached = cache.get(accessToken);
      if (cached) return cached.access;
      const response = await fetchImpl(new URL('/api/me/catalogues', managementApiUrl), {
        headers: { authorization: `Bearer ${accessToken}`, accept: 'application/json' }
      });
      if (response.status === 401 || response.status === 403) return NONE;
      if (!response.ok) throw new Error(`The management API couldn't say who may view this catalogue (${response.status})`);
      const access = accessFrom(await response.json(), await catalogueRepository());
      cache.set(accessToken, { access, at: time });
      return access;
    }
  };
}

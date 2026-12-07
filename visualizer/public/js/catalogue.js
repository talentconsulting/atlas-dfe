// What the catalogue says about each repository, with no page output, so the picker, the repositories page and the tests share it.
import { orgRepoSlug } from './util.js';

/** The views a repository can have, as its page's tabs name them. */
const VIEWS = [
  ['database', 'Data schema', (c) => c.database],
  ['messages', 'Events & commands', (c) => c.messages],
  ['dependencies', 'Dependencies', (c) => c.dependencies || c.messages],
  ['openapi', 'API specs', (c) => c.openapi],
  ['localdev', 'Local dev', (c) => c.localdev],
  ['journeys', 'Journeys', (c) => c.journeys]
];

export const repositoryViews = (source) => VIEWS.filter(([, , has]) => has(source.capabilities || {})).map(([id, label]) => ({ id, label }));

/** Scanned: at least one view has data. A repository only just added to the manifest has none yet. */
export const isScanned = (source) => repositoryViews(source).length > 0;

/** The line under a repository's name in the picker: where it lives, and what it has. */
export function repositoryDetail(source) {
  const views = repositoryViews(source).length;
  return `${orgRepoSlug(source.repository) || source.id} · ${views ? `${views} ${views === 1 ? 'view' : 'views'}` : 'not scanned yet'}`;
}

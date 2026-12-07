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

/**
 * Every event and command any repository catalogues, by name: the repositories that list it and whether it is an
 * event, a command or (named both ways in different repositories) either. `entries` are /api/landscape's sources.
 */
export function messageOwners(entries) {
  const owners = new Map();
  entries.forEach(({ id, messages }) => {
    [['event', messages?.events], ['command', messages?.commands]].forEach(([kind, list]) => (list || []).forEach((message) => {
      if (!message?.name) return;
      const owner = owners.get(message.name) || { sourceIds: new Set(), kinds: new Set() };
      owner.sourceIds.add(id);
      owner.kinds.add(kind);
      owners.set(message.name, owner);
    }));
  });
  return new Map([...owners].map(([name, { sourceIds, kinds }]) => [name, {
    sourceIds: [...sourceIds].sort(),
    kind: kinds.size > 1 ? 'event or command' : [...kinds][0]
  }]));
}

const KIND_LABEL = { event: 'Event', command: 'Command', 'event or command': 'Event or command' };

/**
 * The event/command filter's items: "All", then the messages that link systems, then every other message a system in
 * the diagram catalogues, which stays within it. `systemIds` are the diagram's systems' source ids.
 */
export function eventFilterItems(linkedNames, owners, systemIds, nameOf = (id) => id) {
  const linked = new Set(linkedNames);
  const shown = new Set(systemIds);
  const kind = (name) => KIND_LABEL[owners.get(name)?.kind] || 'Event or command';
  const within = [...owners]
    .filter(([name, owner]) => !linked.has(name) && owner.sourceIds.some((id) => shown.has(id)))
    .map(([name, owner]) => {
      const where = owner.sourceIds.filter((id) => shown.has(id)).map(nameOf);
      return { value: name, label: name, group: 'Within a system', detail: `${kind(name)} · only in ${where.join(', ')}` };
    })
    .sort((a, b) => a.label.localeCompare(b.label));
  return [
    { value: '', label: 'All' },
    ...[...linked].sort((a, b) => a.localeCompare(b)).map((name) => ({ value: name, label: name, group: 'Between systems', detail: kind(name) })),
    ...within
  ];
}

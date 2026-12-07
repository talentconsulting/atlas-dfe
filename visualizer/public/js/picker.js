// A type-ahead picker for long lists (repositories, API specifications): a button showing the current choice that opens
// a search box over the list. Typing narrows it; arrows, Enter and Escape work as in a combobox.
import { escapeHtml } from './util.js';

const RECENT_MAX = 5;
let pickerCount = 0;

const normalise = (text) => String(text ?? '').toLowerCase().replace(/[-_./]+/g, ' ');

/**
 * The items matching `query`, best first: every word typed must appear in an item's label, value, detail or keywords.
 * Items whose label or value starts with the query come first, then those with a word starting with it, then the rest;
 * each group keeps the list's own order. Items with a `group` stay in their groups, in the order the groups first appear.
 */
export function matchItems(items, query) {
  const wanted = normalise(query).trim();
  if (!wanted) return items;
  const words = wanted.split(/\s+/);
  const ranked = [];
  items.forEach((item, index) => {
    const label = normalise(item.label);
    const value = normalise(item.value);
    const haystack = `${label} ${value} ${normalise(item.detail)} ${normalise(item.keywords)}`;
    if (!words.every((word) => haystack.includes(word))) return;
    const rank = label.startsWith(wanted) || value.startsWith(wanted) ? 0
      : ` ${label} ${value}`.includes(` ${words[0]}`) ? 1 : 2;
    ranked.push({ item, rank, index });
  });
  const groups = [...new Set(items.map((item) => item.group))];
  const groupOf = (item) => groups.indexOf(item.group);
  return ranked.sort((a, b) => groupOf(a.item) - groupOf(b.item) || a.rank - b.rank || a.index - b.index).map((entry) => entry.item);
}

function readRecent(key) {
  try { return JSON.parse(localStorage.getItem(key) || '[]').filter((value) => typeof value === 'string'); } catch { return []; }
}

function remember(key, value) {
  try { localStorage.setItem(key, JSON.stringify([value, ...readRecent(key).filter((seen) => seen !== value)].slice(0, RECENT_MAX))); } catch {}
}

/**
 * Turns `root` into a picker. Options:
 * - label: what is being chosen, for the button's and search box's accessible names ("Repository").
 * - noun: [singular, plural] for the count ("repository", "repositories").
 * - recentKey: remember recent choices under this localStorage key and list them first.
 * - footer: (count) => HTML under the list, e.g. a link to browse everything.
 * - onChange: (value) => called when the user picks an item; setting `value` in code doesn't call it.
 * - counted: (item) => whether an item counts towards the totals shown; an "All" item, say, doesn't.
 */
export function createPicker(root, { label, noun = ['item', 'items'], recentKey = null, footer = null, onChange = () => {}, counted = () => true }) {
  const id = `picker-${++pickerCount}`;
  let items = [];
  let value = null;
  let shown = [];
  let active = 0;

  root.classList.add('picker');
  root.innerHTML = `
    <button type="button" class="picker-button" aria-haspopup="listbox" aria-expanded="false">
      <span class="picker-value"></span><span class="picker-count"></span><span class="picker-caret" aria-hidden="true">▾</span>
    </button>
    <div class="picker-panel" hidden>
      <input type="search" class="picker-search" role="combobox" aria-expanded="true" aria-autocomplete="list"
        aria-controls="${id}-list" aria-label="Search ${escapeHtml(label.toLowerCase())}" autocomplete="off" spellcheck="false">
      <p class="picker-summary" aria-live="polite"></p>
      <ul class="picker-list" id="${id}-list" role="listbox" aria-label="${escapeHtml(label)}"></ul>
      <div class="picker-footer"></div>
    </div>`;
  const button = root.querySelector('.picker-button');
  const panel = root.querySelector('.picker-panel');
  const search = root.querySelector('.picker-search');
  const list = root.querySelector('.picker-list');
  const summary = root.querySelector('.picker-summary');
  const count = (n) => `${n} ${n === 1 ? noun[0] : noun[1]}`;
  const total = () => items.filter(counted).length;

  function renderButton() {
    const current = items.find((item) => item.value === value);
    root.querySelector('.picker-value').textContent = current?.label ?? '';
    root.querySelector('.picker-value').title = current?.label ?? '';
    root.querySelector('.picker-count').textContent = total() > 1 ? count(total()) : '';
    button.setAttribute('aria-label', `${label}: ${current?.label ?? 'none'}, from ${count(total())}. Change`);
    button.disabled = items.length === 0;
  }

  function option(item, index) {
    const selected = item.value === value;
    return `<li role="option" id="${id}-${index}" data-index="${index}" aria-selected="${index === active}" class="picker-option${selected ? ' is-current' : ''}">
      <span class="picker-option-label">${escapeHtml(item.label)}${selected ? '<span class="picker-tick" aria-label="(current)"> ✓</span>' : ''}</span>
      ${item.detail ? `<span class="picker-option-detail">${escapeHtml(item.detail)}</span>` : ''}</li>`;
  }

  function renderList() {
    const query = search.value;
    const recent = !query.trim() && recentKey
      ? readRecent(recentKey).map((seen) => items.find((item) => item.value === seen)).filter(Boolean)
      : [];
    const matches = matchItems(items, query);
    shown = [...recent, ...matches.filter((item) => !recent.includes(item))];
    active = Math.min(active, Math.max(shown.length - 1, 0));
    const heading = (text) => `<li class="picker-group" role="presentation">${escapeHtml(text)}</li>`;
    // Group headings, with how many of each match, where items have groups.
    const groupCounts = new Map();
    shown.slice(recent.length).forEach((item) => { if (item.group) groupCounts.set(item.group, (groupCounts.get(item.group) || 0) + 1); });
    let group;
    const rest = shown.slice(recent.length).map((item, index) => {
      const head = item.group && item.group !== group ? heading(`${item.group} (${groupCounts.get(item.group)})`) : '';
      group = item.group;
      return head + option(item, index + recent.length);
    }).join('');
    list.innerHTML = shown.length === 0
      ? `<li class="picker-empty" role="presentation">No ${escapeHtml(noun[1])} match “${escapeHtml(query.trim())}”.</li>`
      : (recent.length ? heading('Recent') + recent.map(option).join('') + (groupCounts.size ? '' : heading(`All ${count(total())}`)) : '') + rest;
    summary.textContent = query.trim() ? `${count(matches.filter(counted).length)} of ${total()} match` : count(total());
    search.setAttribute('aria-activedescendant', shown.length ? `${id}-${active}` : '');
    list.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }

  function open() {
    if (!panel.hidden || items.length === 0) return;
    panel.hidden = false;
    button.setAttribute('aria-expanded', 'true');
    search.value = '';
    // Start on the current item when it is in the list, so Enter keeps it.
    active = 0;
    renderList();
    const current = shown.findIndex((item) => item.value === value);
    if (current > 0) { active = current; renderList(); }
    const footerHtml = footer?.(total()) ?? '';
    root.querySelector('.picker-footer').innerHTML = footerHtml;
    root.querySelector('.picker-footer').hidden = !footerHtml;
    search.focus();
  }

  function close(focusButton = true) {
    if (panel.hidden) return;
    panel.hidden = true;
    button.setAttribute('aria-expanded', 'false');
    if (focusButton) button.focus();
  }

  function choose(item) {
    close();
    if (!item || item.value === value) return;
    value = item.value;
    if (recentKey) remember(recentKey, value);
    renderButton();
    onChange(value);
  }

  button.addEventListener('click', () => (panel.hidden ? open() : close()));
  button.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); open(); }
  });
  search.addEventListener('input', () => { active = 0; renderList(); });
  search.addEventListener('keydown', (event) => {
    const step = { ArrowDown: 1, ArrowUp: -1, PageDown: 10, PageUp: -10 }[event.key];
    if (step && shown.length) {
      event.preventDefault();
      active = Math.max(0, Math.min(shown.length - 1, active + step));
      renderList();
    } else if (event.key === 'Enter') {
      event.preventDefault();
      choose(shown[active]);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      close();
    } else if (event.key === 'Tab') {
      close(false);
    }
  });
  // mousedown, so the search box keeps focus until the choice is made.
  list.addEventListener('mousedown', (event) => {
    const element = event.target.closest('[role="option"]');
    if (!element) return;
    event.preventDefault();
    choose(shown[Number(element.dataset.index)]);
  });
  root.querySelector('.picker-footer').addEventListener('click', (event) => { if (event.target.closest('a')) close(false); });
  // Views rebuild their toolbars, replacing pickers; a replaced picker stops listening.
  const outside = (event) => {
    if (!root.isConnected) document.removeEventListener('mousedown', outside);
    else if (!root.contains(event.target)) close(false);
  };
  document.addEventListener('mousedown', outside);

  return {
    root,
    open,
    close,
    get value() { return value; },
    set value(next) { value = next; renderButton(); },
    get items() { return items; },
    setItems(next, nextValue = value) {
      items = next;
      value = items.some((item) => item.value === nextValue) ? nextValue : items[0]?.value ?? null;
      renderButton();
    }
  };
}

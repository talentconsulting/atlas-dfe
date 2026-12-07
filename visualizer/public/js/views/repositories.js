// Every repository in the catalogue on one page: how many there are, which have been scanned, and what each has.
import { $, content, toolbar } from '../dom.js';
import { destroyCy } from '../graph.js';
import { state } from '../state.js';
import { isScanned, repositoryViews } from '../catalogue.js';
import { escapeHtml, orgRepoSlug, titleCase } from '../util.js';

const SHOW = { all: 'All', scanned: 'Scanned', unscanned: 'Not scanned yet' };

export function setRepositoriesHero() {
  const scanned = state.catalog.filter(isScanned).length;
  $('#mode-eyebrow').textContent = 'Architecture inventory';
  $('#source-title').textContent = 'Repositories';
  $('#source-stats').innerHTML = `
    <div class="stat"><dt>Repositories</dt><dd>${state.catalog.length}</dd></div>
    <div class="stat"><dt>Scanned</dt><dd>${scanned}</dd></div>
    <div class="stat"><dt>Not scanned yet</dt><dd>${state.catalog.length - scanned}</dd></div>
    <div class="stat"><dt>API specs</dt><dd>${state.catalog.reduce((sum, source) => sum + (source.apiFiles?.length || 0), 0)}</dd></div>`;
}

export function loadRepositories() {
  destroyCy();
  state.repositoryFilter = '';
  state.repositoryShow = 'all';
  toolbar.innerHTML = `
    <input id="repository-search" type="search" placeholder="Filter repositories" aria-label="Filter repositories">
    <div class="segmented" role="group" aria-label="Show">${Object.entries(SHOW).map(([id, text]) =>
      `<button type="button" data-repository-show="${id}" aria-pressed="${id === 'all'}">${text}</button>`).join('')}</div>
    <span class="spacer"></span><span class="toolbar-meta" id="repository-count"></span>`;
  $('#repository-search').oninput = (event) => { state.repositoryFilter = event.target.value.toLowerCase().trim(); renderRepositories(); };
  toolbar.querySelectorAll('[data-repository-show]').forEach((button) => {
    button.onclick = () => {
      state.repositoryShow = button.dataset.repositoryShow;
      toolbar.querySelectorAll('[data-repository-show]').forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
      renderRepositories();
    };
  });
  renderRepositories();
}

function renderRepositories() {
  const words = state.repositoryFilter.split(/\s+/).filter(Boolean);
  const shown = state.catalog.filter((source) => {
    if (state.repositoryShow === 'scanned' && !isScanned(source)) return false;
    if (state.repositoryShow === 'unscanned' && isScanned(source)) return false;
    const haystack = `${titleCase(source.name)} ${source.id} ${source.repository}`.toLowerCase().replace(/[-_]/g, ' ');
    return words.every((word) => haystack.includes(word.replace(/[-_]/g, ' ')));
  });
  $('#repository-count').textContent = `${shown.length} of ${state.catalog.length} repositories`;
  content.innerHTML = shown.length === 0
    ? '<div class="empty-state"><span class="empty-icon" aria-hidden="true">◇</span><h2>No repositories match</h2><p>Try fewer words, or show all.</p></div>'
    : `<div class="table-scroll"><table class="data-table repositories-table">
      <thead><tr><th>Repository</th><th>On GitHub</th><th>Views</th><th>API specs</th><th>Commit</th></tr></thead>
      <tbody>${shown.map(row).join('')}</tbody></table></div>`;
}

function row(source) {
  const views = repositoryViews(source);
  const commit = Object.values(source.scans || {}).map((scan) => scan?.['last-commit-hash-scanned']).find(Boolean) || '';
  return `<tr>
    <td><a href="/service/${encodeURIComponent(source.id)}" data-open-source="${escapeHtml(source.id)}">${escapeHtml(titleCase(source.name))}</a></td>
    <td><a class="repo-path" href="${escapeHtml(source.repository)}" target="_blank" rel="noreferrer">${escapeHtml(orgRepoSlug(source.repository) || source.repository)}</a></td>
    <td>${views.length ? `<div class="badges tight">${views.map((view) => `<span class="badge blue">${escapeHtml(view.label)}</span>`).join('')}</div>` : '<span class="badge amber">Not scanned yet</span>'}</td>
    <td>${source.apiFiles?.length || '<span class="muted">—</span>'}</td>
    <td>${commit ? `<code title="${escapeHtml(commit)}">${escapeHtml(commit.slice(0, 7))}</code>` : '<span class="muted">—</span>'}</td>
  </tr>`;
}

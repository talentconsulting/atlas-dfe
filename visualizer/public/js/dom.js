// The page elements every view writes into, and the $ selector shorthand.
import { createPicker } from './picker.js';

export const $ = (selector) => document.querySelector(selector);
// The repository picker in the top bar. Its `value` is the repository id; picking one fires a 'pick' event on its root.
export const sourceSelect = createPicker($('#source-picker'), {
  label: 'Repository',
  noun: ['repository', 'repositories'],
  recentKey: 'atlas.recentRepositories',
  footer: (count) => `<a href="/repositories" data-browse-repositories>Browse all ${count} repositories</a>`,
  onChange: () => $('#source-picker').dispatchEvent(new Event('pick'))
});
export const content = $('#content');
export const toolbar = $('#toolbar');
export const tabs = $('#view-tabs');
export const homeToggle = $('#home-toggle');
export const landscapeToggle = $('#landscape-toggle');
export const repositoriesToggle = $('#repositories-toggle');
export const topicsToggle = $('#topics-toggle');
export const testDataToggle = $('#testdata-toggle');
export const serviceToggle = $('#service-toggle');

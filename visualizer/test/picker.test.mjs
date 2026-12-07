import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isScanned, repositoryDetail, repositoryViews } from '../public/js/catalogue.js';
import { matchItems } from '../public/js/picker.js';

const repo = (id, label = id) => ({ value: id, label, keywords: `https://github.com/SkillsFundingAgency/${id}` });
const repos = [
  repo('das-apim-endpoints', 'Das Apim Endpoints'),
  repo('das-candidate-account-api', 'Das Candidate Account Api'),
  repo('das-findapprenticeship-api', 'Das Findapprenticeship Api'),
  repo('das-recruit', 'Das Recruit'),
  repo('das-recruit-api', 'Das Recruit Api'),
  repo('das-location-api', 'Das Location Api')
];
const values = (items) => items.map((item) => item.value);

test('an empty search lists everything in order', () => {
  assert.deepEqual(values(matchItems(repos, '  ')), values(repos));
});

test('every word typed must match, in any order, ignoring case and dashes', () => {
  assert.deepEqual(values(matchItems(repos, 'API recruit')), ['das-recruit-api']);
  assert.deepEqual(values(matchItems(repos, 'das-recruit')), ['das-recruit', 'das-recruit-api']);
  assert.deepEqual(values(matchItems(repos, 'nothing like this')), []);
});

test('names starting with the search come first, then words starting with it, then the rest', () => {
  const items = [repo('x-apim', 'Gateway apim'), repo('apim-portal', 'Apim Portal'), repo('rapimage', 'Rapimage')];
  assert.deepEqual(values(matchItems(items, 'apim')), ['apim-portal', 'x-apim', 'rapimage']);
});

test('the GitHub address is searched too', () => {
  assert.deepEqual(values(matchItems(repos, 'skillsfundingagency location')), ['das-location-api']);
});

test('a repository is scanned once any view has data, and the picker says what it has', () => {
  const scanned = { id: 'das-recruit', repository: 'https://github.com/SkillsFundingAgency/das-recruit', capabilities: { database: true, openapi: true } };
  const fresh = { id: 'das-recruit-jobs', repository: 'https://github.com/SkillsFundingAgency/das-recruit-jobs', capabilities: {} };
  assert.deepEqual(repositoryViews(scanned).map((view) => view.id), ['database', 'openapi']);
  assert.equal(isScanned(scanned), true);
  assert.equal(isScanned(fresh), false);
  assert.equal(repositoryDetail(scanned), 'SkillsFundingAgency/das-recruit · 2 views');
  assert.equal(repositoryDetail(fresh), 'SkillsFundingAgency/das-recruit-jobs · not scanned yet');
});

test('events alone count as a dependencies view', () => {
  assert.deepEqual(repositoryViews({ capabilities: { messages: true } }).map((view) => view.id), ['messages', 'dependencies']);
});

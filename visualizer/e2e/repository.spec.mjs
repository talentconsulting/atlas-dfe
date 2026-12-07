// A repository's page and each of its view tabs.
import { expect, openTab, test } from './fixtures.mjs';

test('the repository picker opens a repository at its address', async ({ page }) => {
  await page.goto('/service/das-commitments');
  await expect(page.locator('#source-title')).toHaveText('Das Commitments');
  await expect(page.locator('#repo-link')).toHaveAttribute('href', 'https://github.com/SkillsFundingAgency/das-commitments');
  const picker = page.locator('#source-picker');
  await expect(picker.locator('.picker-button')).toContainText('Das Commitments');
  await expect(picker.locator('.picker-button')).toContainText('6 repositories');
  await picker.locator('.picker-button').click();
  await page.getByRole('combobox', { name: 'Search repository' }).fill('learn');
  await expect(picker.getByRole('option')).toHaveCount(1);
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/service\/das-learning$/);
  await expect(page.locator('#source-title')).toHaveText('Das Learning');
  await expect(picker.locator('.picker-panel')).toBeHidden();
});

test('the repository picker searches by any words, works from the keyboard, and remembers recent repositories', async ({ page }) => {
  await page.goto('/service/das-commitments');
  const picker = page.locator('#source-picker');
  await picker.locator('.picker-button').click();
  const search = page.getByRole('combobox', { name: 'Search repository' });
  await expect(search).toBeFocused();
  await expect(picker.getByRole('option')).toHaveCount(6);
  await expect(picker.getByRole('option', { name: /not scanned yet/ })).toHaveCount(1);
  await search.fill('api courses');
  await expect(picker.locator('.picker-summary')).toHaveText('1 repository of 6 match');
  await search.fill('zzz');
  await expect(picker.locator('.picker-empty')).toContainText('No repositories match');
  await search.press('Escape');
  await expect(picker.locator('.picker-panel')).toBeHidden();
  await expect(picker.locator('.picker-button')).toBeFocused();

  await picker.locator('.picker-button').click();
  await search.fill('payments');
  await picker.getByRole('option', { name: /Payments V2 Common/ }).click();
  await expect(page).toHaveURL(/\/service\/das-payments-v2-common$/);
  await picker.locator('.picker-button').click();
  await expect(picker.locator('.picker-group').first()).toHaveText('Recent');
  await expect(picker.getByRole('option').first()).toContainText('Das Payments V2 Common');
});

test('the repository picker links to every repository', async ({ page }) => {
  await page.goto('/service/das-commitments');
  await page.locator('#source-picker .picker-button').click();
  await page.getByRole('link', { name: 'Browse all 6 repositories' }).click();
  await expect(page).toHaveURL(/\/repositories$/);
  await expect(page.locator('#source-title')).toHaveText('Repositories');
});

test('tabs with no generated data are disabled', async ({ page }) => {
  await page.goto('/service/das-courses-api');
  await expect(page.locator('[data-view="messages"]')).toBeDisabled();
  await expect(page.locator('[data-view="journeys"]')).toBeDisabled();
  await expect(page.locator('[data-view="database"]')).toBeEnabled();
});

test.describe('data schema', () => {
  test('diagram draws every table, and the grid lists them', async ({ page }) => {
    await openTab(page, 'das-commitments', 'database');
    await expect(page.locator('#erd-cy canvas').first()).toBeAttached();
    await expect(page.locator('#toolbar')).toContainText('8 tables');
    await page.locator('[data-db-view="grid"]').click();
    await expect(page.locator('.schema-card')).toHaveCount(8);
  });

  test('opening a table shows its columns, relationships and indexes', async ({ page }) => {
    await openTab(page, 'das-commitments', 'database');
    await page.locator('[data-db-view="grid"]').click();
    await page.locator('.schema-card', { hasText: 'dbo.ChangeOfPartyRequest' }).click();
    await expect(page.locator('#content h2')).toHaveText('ChangeOfPartyRequest');
    for (const tab of ['relationships', 'indexes', 'columns']) {
      await page.locator(`[data-table-tab="${tab}"]`).click();
      await expect(page.locator(`#table-${tab}-panel`)).toBeVisible();
    }
    await page.locator('#back').click();
    await expect(page.locator('.schema-card')).toHaveCount(8);
  });

  test('test data view picks up the tables a table needs', async ({ page }) => {
    await openTab(page, 'das-commitments', 'database');
    await page.locator('[data-db-view="testdata"]').click();
    await page.locator('#td-table').selectOption('ChangeOfPartyRequest');
    await expect(page.locator('.testdata-plan tbody tr td:nth-child(2) code')).toHaveText(['dbo.Commitment', 'dbo.Apprenticeship', 'dbo.ChangeOfPartyRequest']);
    await expect(page.locator('#td-sql')).toContainText('COMMIT TRANSACTION;');
  });

  test('a scanned schema with no tables has no Data schema tab', async ({ page }) => {
    await page.goto('/service/das-payments-v2-common');
    await expect(page.locator('[data-view="database"]')).toBeDisabled();
  });
});

test('events and commands lists the catalogue and shows details', async ({ page }) => {
  await openTab(page, 'das-commitments', 'messages');
  await expect(page.locator('#toolbar')).toContainText('6 events · 6 commands');
  await page.locator('[data-kind="command"]').click();
  await expect(page.locator('[data-kind="command"]')).toHaveAttribute('aria-pressed', 'true');
  await page.locator('[data-message]').first().click();
  await expect(page.locator('#content .detail')).not.toBeEmpty();
});

test.describe('dependencies', () => {
  test('draws the diagram and lists dependencies', async ({ page }) => {
    await openTab(page, 'das-commitments', 'dependencies');
    await expect(page.locator('#dep-cy canvas').first()).toBeAttached();
    await expect(page.locator('#toolbar')).toContainText('dependencies');
  });

  test('shows the PlantUML source', async ({ page }) => {
    await openTab(page, 'das-commitments', 'dependencies');
    await page.locator('[data-dep-view="puml"]').click();
    await expect(page.locator('#content pre')).toContainText('@startuml');
  });
});

test.describe('API specs', () => {
  test('lists operations from the chosen spec, with details', async ({ page }) => {
    await openTab(page, 'das-commitments', 'openapi');
    const specs = page.locator('#api-file');
    await expect(specs.locator('.picker-button')).toContainText('2 specifications');
    await specs.locator('.picker-button').click();
    await page.getByRole('combobox', { name: 'Search specification' }).fill('cohort');
    await page.keyboard.press('Enter');
    await expect(specs.locator('.picker-button')).toContainText('CohortController');
    await expect(page.locator('.list-button', { hasText: '/api/cohorts' }).first()).toBeVisible();
    await page.locator('.list-button').first().click();
    await expect(page.locator('#content .detail')).toContainText('Parameters');
  });

  test('offers the Postman downloads', async ({ page }) => {
    await openTab(page, 'das-commitments', 'openapi');
    await expect(page.locator('a[href$="/postman-collection"]')).toBeVisible();
  });

  test('switches to the models view', async ({ page }) => {
    await openTab(page, 'das-commitments', 'openapi');
    await page.locator('[data-api-view="schemas"]').click();
    await expect(page.locator('[data-api-view="schemas"]')).toHaveAttribute('aria-pressed', 'true');
  });
});

test('local dev lists the services and configuration keys', async ({ page }) => {
  await openTab(page, 'das-commitments', 'localdev');
  await expect(page.locator('#toolbar')).toContainText('configuration keys');
  await expect(page.locator('.service-card').first()).toBeVisible();
});

test('journeys draws a journey, and lists every page', async ({ page }) => {
  await openTab(page, 'das-admin-roatp-web', 'journeys');
  await expect(page.locator('#journey-cy canvas').first()).toBeAttached();
  await page.locator('#journey-picker').selectOption('all');
  await expect(page.locator('[data-journey-page]').first()).toBeVisible();
});

test('a repository that has not been scanned yet still opens', async ({ page }) => {
  await page.goto('/service/das-not-yet-scanned');
  await expect(page.locator('#source-title')).toHaveText('Das Not Yet Scanned');
  await expect(page.locator('#view-tabs [data-view]:not([disabled])')).toHaveCount(0);
  await expect(page.locator('#content')).toContainText('Nothing catalogued yet');
});

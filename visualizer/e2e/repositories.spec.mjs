// The repositories page: how many there are, which are scanned, and a way into each.
import { expect, test } from './fixtures.mjs';

test('counts every repository and lists each with its views', async ({ page }) => {
  await page.goto('/repositories');
  await expect(page.locator('#source-title')).toHaveText('Repositories');
  const stats = page.locator('#source-stats');
  await expect(stats.locator('.stat', { hasText: 'Repositories' }).locator('dd')).toHaveText('6');
  await expect(stats.locator('.stat', { hasText: 'Not scanned yet' }).locator('dd')).toHaveText('1');
  await expect(page.locator('.repositories-table tbody tr')).toHaveCount(6);
  const commitments = page.locator('.repositories-table tbody tr', { hasText: 'Das Commitments' });
  await expect(commitments).toContainText('SkillsFundingAgency/das-commitments');
  await expect(commitments).toContainText('API specs');
  await expect(page.locator('#repositories-toggle')).toHaveAttribute('aria-current', '');
});

test('filters by words and by whether a repository has been scanned', async ({ page }) => {
  await page.goto('/repositories');
  await page.getByRole('searchbox', { name: 'Filter repositories' }).fill('courses');
  await expect(page.locator('.repositories-table tbody tr')).toHaveCount(1);
  await expect(page.locator('#repository-count')).toHaveText('1 of 6 repositories');
  await page.getByRole('searchbox', { name: 'Filter repositories' }).fill('');
  await page.locator('[data-repository-show="unscanned"]').click();
  await expect(page.locator('.repositories-table tbody tr')).toHaveCount(1);
  await expect(page.locator('.repositories-table tbody tr')).toContainText('Not scanned yet');
  await page.getByRole('searchbox', { name: 'Filter repositories' }).fill('commitments');
  await expect(page.locator('.empty-state')).toContainText('No repositories match');
});

test('opens a repository from the list, and Back returns to it', async ({ page }) => {
  await page.goto('/repositories');
  await page.getByRole('link', { name: 'Das Learning' }).click();
  await expect(page).toHaveURL(/\/service\/das-learning$/);
  await expect(page.locator('#source-title')).toHaveText('Das Learning');
  await page.goBack();
  await expect(page.locator('#source-title')).toHaveText('Repositories');
});

import { test, expect } from '@playwright/test';

test('todo @sanity', async ({ page }) => {
  await page.goto('https://todomvc.com/examples/react/dist/');
  await page.getByTestId('text-input').click();
  await page.getByTestId('text-input').fill('Learn Playwright');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('Build Projects');
  await page.getByTestId('text-input').press('Enter');
  await page.getByRole('listitem').filter({ hasText: 'Learn Playwright' }).getByTestId('todo-item-toggle').check();
  await page.getByRole('button', { name: 'Delete todo' }).click();
  await expect(page.getByTestId('todo-item-label')).toContainText('Build Projects');
  await page.getByRole('link', { name: 'Active' }).click();
  await page.getByRole('link', { name: 'All' }).click();
  await page.getByRole('link', { name: 'Completed' }).click();
  await expect(page.getByTestId('footer-navigation')).toContainText('AllActiveCompleted');
  await page.getByRole('link', { name: 'All' }).click();
  await expect(page.getByTestId('todo-item-label')).toBeVisible();
});
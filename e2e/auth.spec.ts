import { test, expect } from '@playwright/test';

test.describe('Auth', () => {
  test('login page renders', async ({ page }, testInfo) => {
    await page.goto('/auth/login');

    await expect(page.getByText('Welcome back')).toBeVisible();
    await expect(page.getByPlaceholder('you@example.com')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Send Magic Link' })).toBeVisible();

    const viewport = testInfo.project.name;
    await page.screenshot({
      path: `e2e/screenshots/auth-login-${viewport}.png`,
      fullPage: false,
    });
  });

  test('login page has password fallback toggle', async ({ page }) => {
    await page.goto('/auth/login');

    await page.getByText('Use password instead').click();
    await expect(page.getByRole('button', { name: 'Sign In' })).toBeVisible();
    await expect(page.getByText('Use magic link instead')).toBeVisible();
  });

  test('signup redirects to onboard', async ({ page }) => {
    await page.goto('/auth/signup');
    await page.waitForURL('/onboard');
    await expect(page.getByText("Let's get to know you")).toBeVisible();
  });
});

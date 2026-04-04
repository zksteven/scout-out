import { test, expect } from '@playwright/test';

test.describe('Landing Page', () => {
  test('renders hero section with CTA', async ({ page }, testInfo) => {
    await page.goto('/');

    // Verify hero content
    await expect(page.getByText('Your personal events scout,')).toBeVisible();
    await expect(page.getByText('delivered weekly.')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Start Your Free Trial' }).first()).toBeVisible();

    // Screenshot
    const viewport = testInfo.project.name;
    await page.screenshot({
      path: `e2e/screenshots/landing-hero-${viewport}.png`,
      fullPage: false,
    });
  });

  test('renders how it works section', async ({ page }, testInfo) => {
    await page.goto('/');
    await page.locator('#how-it-works').scrollIntoViewIfNeeded();

    await expect(page.getByText('How it works')).toBeVisible();
    await expect(page.getByText('Tell us what you love')).toBeVisible();

    const viewport = testInfo.project.name;
    await page.screenshot({
      path: `e2e/screenshots/landing-how-it-works-${viewport}.png`,
      fullPage: false,
    });
  });

  test('renders pricing section', async ({ page }, testInfo) => {
    await page.goto('/');
    await page.locator('#pricing').scrollIntoViewIfNeeded();

    await expect(page.getByText('Simple pricing')).toBeVisible();
    await expect(page.getByText('$5')).toBeVisible();
    await expect(page.getByText('$50')).toBeVisible();

    const viewport = testInfo.project.name;
    await page.screenshot({
      path: `e2e/screenshots/landing-pricing-${viewport}.png`,
      fullPage: false,
    });
  });

  test('full page screenshot', async ({ page }, testInfo) => {
    await page.goto('/');
    const viewport = testInfo.project.name;
    await page.screenshot({
      path: `e2e/screenshots/landing-full-${viewport}.png`,
      fullPage: true,
    });
  });
});

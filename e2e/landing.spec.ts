import { test, expect } from '@playwright/test';

test.describe('Landing Page', () => {
  test('renders hero with waitlist capture', async ({ page }, testInfo) => {
    await page.goto('/');

    // Verify hero content
    await expect(page.getByRole('heading', { name: /get out this weekend, made easy/i })).toBeVisible();
    await expect(page.getByText(/picked just for you/i)).toBeVisible();

    // Waitlist form starts with category selection, then reveals email step
    await expect(page.getByText('What are you into?').first()).toBeVisible();
    await page.getByRole('button', { name: 'Music' }).first().click();
    await page.getByRole('button', { name: 'Continue' }).first().click();

    const email = page.locator('#waitlist-email-light');
    await expect(email).toBeVisible();
    await email.fill('playwright-test@example.com');
    await expect(page.getByRole('button', { name: /join the waitlist/i }).first()).toBeVisible();

    const viewport = testInfo.project.name;
    await page.screenshot({
      path: `e2e/screenshots/landing-hero-${viewport}.png`,
      fullPage: false,
    });
  });

  test('renders how it works section', async ({ page }, testInfo) => {
    await page.goto('/');
    await page.locator('#how-it-works').scrollIntoViewIfNeeded();

    await expect(page.getByText('How the scouting works')).toBeVisible();
    await expect(page.getByText('Tell your Scout what you love')).toBeVisible();
    await expect(page.getByText('The AI reads everything')).toBeVisible();

    const viewport = testInfo.project.name;
    await page.screenshot({
      path: `e2e/screenshots/landing-how-it-works-${viewport}.png`,
      fullPage: false,
    });
  });

  test('renders pricing section with waitlist CTAs', async ({ page }, testInfo) => {
    await page.goto('/');
    await page.locator('#pricing').scrollIntoViewIfNeeded();

    await expect(page.getByText('Simple pricing at launch')).toBeVisible();
    await expect(page.getByText('$5', { exact: true })).toBeVisible();
    await expect(page.getByText('$50', { exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: /join the waitlist/i }).first()).toBeVisible();

    const viewport = testInfo.project.name;
    await page.screenshot({
      path: `e2e/screenshots/landing-pricing-${viewport}.png`,
      fullPage: false,
    });
  });

  test('renders legal pages', async ({ page }) => {
    await page.goto('/privacy');
    await expect(page.getByRole('heading', { name: 'Privacy Policy' })).toBeVisible();
    await page.goto('/terms');
    await expect(page.getByRole('heading', { name: 'Terms of Service' })).toBeVisible();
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

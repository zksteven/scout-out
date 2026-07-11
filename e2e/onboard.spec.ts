import { test, expect } from '@playwright/test';

test.describe('Onboarding Flow', () => {
  test('step 1: basic info', async ({ page }, testInfo) => {
    await page.goto('/onboard');

    await expect(page.getByText("Let's get to know you")).toBeVisible();
    await expect(page.getByPlaceholder('First Last')).toBeVisible();

    const viewport = testInfo.project.name;
    await page.screenshot({
      path: `e2e/screenshots/onboard-step1-${viewport}.png`,
      fullPage: false,
    });
  });

  test('step 2: categories', async ({ page }, testInfo) => {
    await page.goto('/onboard');

    // Fill step 1 and advance
    await page.getByPlaceholder('First Last').fill('Test User');
    await page.getByPlaceholder('you@example.com').fill('test@example.com');
    await page.locator('select').selectOption('New York, NY');
    await page.getByRole('button', { name: 'Continue' }).click();

    await expect(page.getByText('What are you into?')).toBeVisible();

    const viewport = testInfo.project.name;
    await page.screenshot({
      path: `e2e/screenshots/onboard-step2-${viewport}.png`,
      fullPage: false,
    });
  });

  test('step 3: experience groups', async ({ page }, testInfo) => {
    await page.goto('/onboard');

    // Fill step 1
    await page.getByPlaceholder('First Last').fill('Test User');
    await page.getByPlaceholder('you@example.com').fill('test@example.com');
    await page.locator('select').selectOption('New York, NY');
    await page.getByRole('button', { name: 'Continue' }).click();

    // Step 2: select a category
    await page.getByText('Music').click();
    await page.getByRole('button', { name: 'Continue' }).click();

    await expect(page.getByText('Who are you going with?')).toBeVisible();

    const viewport = testInfo.project.name;
    await page.screenshot({
      path: `e2e/screenshots/onboard-step3-${viewport}.png`,
      fullPage: false,
    });
  });

  test('step 4: free text', async ({ page }, testInfo) => {
    await page.goto('/onboard');

    // Fill steps 1-3
    await page.getByPlaceholder('First Last').fill('Test User');
    await page.getByPlaceholder('you@example.com').fill('test@example.com');
    await page.locator('select').selectOption('New York, NY');
    await page.getByRole('button', { name: 'Continue' }).click();

    await page.getByText('Music').click();
    await page.getByRole('button', { name: 'Continue' }).click();

    await page.getByText('Date Night').click();
    await page.getByRole('button', { name: 'Continue' }).click();

    await expect(page.getByText('Anything else?')).toBeVisible();

    const viewport = testInfo.project.name;
    await page.screenshot({
      path: `e2e/screenshots/onboard-step4-${viewport}.png`,
      fullPage: false,
    });
  });

  test('step 5: review', async ({ page }, testInfo) => {
    await page.goto('/onboard');

    // Fill all steps
    await page.getByPlaceholder('First Last').fill('Test User');
    await page.getByPlaceholder('you@example.com').fill('test@example.com');
    await page.locator('select').selectOption('New York, NY');
    await page.getByRole('button', { name: 'Continue' }).click();

    await page.getByText('Music').click();
    await page.getByRole('button', { name: 'Continue' }).click();

    await page.getByText('Date Night').click();
    await page.getByRole('button', { name: 'Continue' }).click();

    await page.getByRole('button', { name: 'Continue' }).click();

    await expect(page.getByText('Looking good, Test!')).toBeVisible();

    const viewport = testInfo.project.name;
    await page.screenshot({
      path: `e2e/screenshots/onboard-step5-review-${viewport}.png`,
      fullPage: false,
    });
  });
});

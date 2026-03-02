import { test, expect } from '@playwright/test';

test.describe('Task 1', () => {
    test('Verify app runs locally', async ({ page }) => {
        // Navigate to the local app
        await page.goto('http://localhost:3000/');

        // Verify the app has loaded successfully by checking the title
        await expect(page).toHaveTitle(/Product Catalog | QA Test Playground/i);

        // Verify the main heading is present
        const heading = page.locator('h1');
        await expect(heading).toHaveText('Product Catalog');
    });
});

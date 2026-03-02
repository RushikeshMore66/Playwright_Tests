const { test, expect } = require('@playwright/test');

test('Saucedemo login test', async ({ page }) => {
    // Navigate to the Saucedemo login page
    await page.goto('https://www.saucedemo.com/');

    // Verify the page title
    await expect(page).toHaveTitle(/Swag Labs/);

    // Fill in the username and password
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');

    // Click the login button
    await page.locator('[data-test="login-button"]').click();

    // Verify successful login by checking the URL and a page element
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(page.locator('.title')).toHaveText('Products');
});

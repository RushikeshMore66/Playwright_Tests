import { test, expect } from '@playwright/test';

test.describe('Task 6: Handle Alerts, Dialogs, and Popups for web-app-test-automation', () => {
    test.beforeAll(async () => {
        console.log('Ensure you are running the test server with: npm start in web-app-test-automation');
    });

    test('Should handle a Javascript confirm dialog in the Cart page', async ({ page }) => {
        // Navigate to the local test application
        await page.goto('http://localhost:3000');

        // Verify product catalog exists and wait for Add to Cart button
        const addToCartBtn = page.locator('[data-add-to-cart]').first();
        await expect(addToCartBtn).toBeVisible();

        // Add first available product to cart
        await addToCartBtn.click();

        // Wait for the toast to appear, verifying action actually sent
        await expect(page.locator('.toast-title').first()).toHaveText('Added to cart', { timeout: 5000 });

        // Navigate to cart
        await page.goto('http://localhost:3000/cart');

        // Wait for cart item removal button to be visible
        const removeButton = page.locator('button[data-action="remove"]').first();
        await expect(removeButton).toBeVisible();

        // 1. Handle Confirm Dialog (Accept)
        // Setup listener before clicking
        let dialogHandled = false;
        page.once('dialog', async dialog => {
            expect(dialog.type()).toBe('confirm');
            expect(dialog.message()).toBe('Are you sure you want to remove this item from cart?');
            await dialog.accept();
            dialogHandled = true;
        });

        await removeButton.click();

        // Ensure item is removed and cart empty message is visible
        await expect(page.locator('[data-cart-empty]')).not.toHaveClass(/hidden/);
        expect(dialogHandled).toBe(true);

        // -- Testing dismiss --
        await page.goto('http://localhost:3000');
        await expect(addToCartBtn).toBeVisible();
        await addToCartBtn.click();

        // Navigate to cart again
        await page.goto('http://localhost:3000/cart');

        await expect(removeButton).toBeVisible();

        // 2. Handle Confirm Dialog (Dismiss)
        let dialogDismissed = false;
        page.once('dialog', async dialog => {
            expect(dialog.type()).toBe('confirm');
            await dialog.dismiss();
            dialogDismissed = true;
        });

        await removeButton.click();

        // Ensure item is NOT removed
        const cartItems = page.locator('.cart-item');
        await expect(cartItems).toHaveCount(1);
        expect(dialogDismissed).toBe(true);
    });
});

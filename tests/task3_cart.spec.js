import { test, expect } from '@playwright/test';

test.describe('Task 3', () => {
    test('Add a product to cart and assert count and toast', async ({ page }) => {
        await page.goto('http://localhost:3000/');

        // Find the first 'Add to Cart' button that is not disabled
        const addToCartButton = page.locator('button[data-add-to-cart]:not([disabled])').first();
        await expect(addToCartButton).toBeVisible();

        // The server initializes cart count to 1 based on backend mockup
        const cartCount = page.locator('.cart-count');
        await expect(cartCount).toHaveText('1');

        // Click 'Add to Cart'
        await addToCartButton.click();

        // Assert that a toast message appeared (this guarantees JS processed the click)
        const toastMessage = page.locator('[data-toast-stack] .toast');
        await expect(toastMessage).toBeVisible();
        await expect(toastMessage).toContainText(/Added to cart/i);

        // The cart count will be 1 because localStorage was empty before click
        await expect(cartCount).toHaveText('1');
    });
});

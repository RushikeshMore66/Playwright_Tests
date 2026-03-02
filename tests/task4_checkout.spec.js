import { test, expect } from '@playwright/test';

test.describe('Task 4', () => {
    test('End to end checkout flow', async ({ page }) => {
        await page.goto('http://localhost:3000/');

        // 1. Add a product to cart
        const addToCartButton = page.locator('button[data-add-to-cart]:not([disabled])').first();
        const productName = await page.locator('.product-card').first().locator('h2').textContent();
        await addToCartButton.click();

        // Wait for the cart to update
        await expect(page.locator('.cart-count')).toHaveText('1');

        // 2. Click the cart icon
        await page.locator('.cart-link').click();
        await expect(page).toHaveURL(/.*\/cart/);

        // 3. Assert the product is present in cart (using h2 instead of h3)
        const cartItemTitle = page.locator('.cart-item h2');
        await expect(cartItemTitle).toBeVisible();
        await expect(cartItemTitle).toHaveText(productName);

        // 4. Proceed to checkout
        await page.locator('a[href="/checkout"].btn.primary').click();
        await expect(page).toHaveURL(/.*\/checkout/);

        // 5. Complete Address details
        await page.fill('input[name="customerName"]', 'John Doe');
        await page.fill('input[name="email"]', 'john@example.com');
        await page.fill('input[name="streetAddress"]', '123 Test Street');
        await page.fill('input[name="city"]', 'Testville');
        await page.fill('input[name="zipCode"]', '12345');

        // Select standard shipping
        await page.selectOption('select[name="shippingMethod"]', 'standard');

        // 6. Complete Payment details
        await page.fill('input[name="cardNumber"]', '4111 1111 1111 1111');
        await page.fill('input[name="cardName"]', 'John Doe');
        await page.fill('input[name="expiry"]', '12/25');
        await page.fill('input[name="cvv"]', '123');

        // 7. Place order
        await page.click('button[type="submit"]');

        // Wait for success toast
        const alertBox = page.locator('[data-alert]');
        await expect(alertBox).toBeVisible();
        await expect(alertBox).toContainText(/Order .* created/i);

        // 8. Verify Order (it redirects to /orders eventually)
        // The app redirects to /orders after 1200ms
        await expect(page).toHaveURL(/.*\/orders/);

        // Assert on order confirmation page
        await expect(page.locator('h1')).toHaveText('Recent Orders');
    });
});

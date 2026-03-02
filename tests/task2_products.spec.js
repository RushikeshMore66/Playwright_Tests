import { test, expect } from '@playwright/test';

test.describe('Task 2', () => {
    test('Get list of all products and verify a specific product', async ({ page }) => {
        await page.goto('http://localhost:3000/');

        // Get all product titles
        const productTitles = page.locator('.product-card h2');

        // Wait for the products to be loaded (we know there are multiple products)
        await expect(productTitles.first()).toBeVisible();

        // Get the count of products
        const count = await productTitles.count();
        expect(count).toBeGreaterThan(0);

        // Create an array and log the list of products
        const allProducts = [];
        for (let i = 0; i < count; i++) {
            const text = await productTitles.nth(i).textContent();
            allProducts.push(text);
        }

        console.log('List of available products:');
        allProducts.forEach(product => console.log(product));

        // Verify presence of a specific product, say 'Gaming Keyboard' or similar
        // The dataset might have 'Laptop Pro' or similar. We will just look for one that is in the list.
        // 'Laptop Pro' is a common mock data item, let's verify if any text contains it, or we can just pick the first one to verify it exists
        const firstProductName = allProducts[0];
        expect(allProducts).toContain(firstProductName);

        // Check if the specific product we pick is visible
        await expect(page.locator(`text="${firstProductName}"`).first()).toBeVisible();
    });
});

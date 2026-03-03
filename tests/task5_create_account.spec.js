import { test, expect } from '@playwright/test';

test.describe('Task 5: Salesforce Account Creation', () => {
    test.setTimeout(120000);
    test('Create an Account and verify details', async ({ page }) => {
        // Salesforce credentials from hardcoded values
        const username = 'rushimore7777-qxwn@force.com';
        const password = '[PASSWORD]';
        const loginUrl = 'https://login.salesforce.com/';

        if (!username || !password) {
            console.log('Skipping test: Salesforce credentials are not provided.');
            test.skip();
            return;
        }

        // Navigate to login
        await page.goto(loginUrl);
        await page.fill('#username', username);
        await page.fill('#password', password);
        await page.click('#Login');

        // Wait for the main navigation Accounts tab (or link) to be visible
        const accountsTab = page.locator('a[title="Accounts"], a:has-text("Accounts")').first();
        await accountsTab.waitFor({ state: 'visible', timeout: 60000 });

        // Generate a unique account name
        const uniqueId = Date.now().toString();
        const accountName = `Test Account ${uniqueId}`;
        const phone = '555-019-2038';
        const industry = 'Technology';

        // Click on Accounts tab
        await accountsTab.click();

        // Wait for Accounts list view to load and click New
        const newButton = page.locator('a[title="New"], button[name="New"]');
        // Because of the way Salesforce UI renders, there might be multiple "New" buttons (e.g., related lists). We target the primary one.
        await newButton.first().waitFor({ state: 'visible' });
        await newButton.first().click();

        // Wait for the modal to appear
        await page.waitForSelector('h2:has-text("New Account"), div.modal-header h2', { state: 'visible' });

        // Fill Account Name
        // Modern Lightning UI uses input with labels or specific field names
        const nameInput = page.locator('input[name="Name"]');
        await nameInput.waitFor({ state: 'visible' });
        await nameInput.fill(accountName);

        // Fill Phone
        const phoneInput = page.locator('input[name="Phone"]');
        if (await phoneInput.isVisible()) {
            await phoneInput.fill(phone);
        }

        // Select Industry (Combobox/Dropdown)
        // Salesforce comboboxes usually require a click to open, then a click on the option.
        const industryCombobox = page.locator('button[aria-label="Industry"], input[placeholder="Select Industry"], lightning-combobox[data-field="Industry"] label');
        if (await industryCombobox.isVisible()) {
            await industryCombobox.click();
            const listboxItem = page.locator(`lightning-base-combobox-item[data-value="${industry}"], lightning-base-combobox-item span[title="${industry}"]`);
            await listboxItem.waitFor({ state: 'visible' });
            await listboxItem.click();
        }

        // Click Save
        const saveButton = page.locator('button[name="SaveEdit"]');
        await saveButton.waitFor({ state: 'visible' });
        await saveButton.click();

        // Wait for success toast
        const toastMessage = page.locator('.toastMessage');
        await expect(toastMessage).toBeVisible({ timeout: 15000 });
        await expect(toastMessage).toContainText(`Account "${accountName}" was created.`);

        // Verify the created account details
        // Wait for the record page to load (checking for the title component with the account name)
        const recordTitle = page.locator(`slot[name="primaryField"] lightning-formatted-text:has-text("${accountName}"), h1:has-text("${accountName}")`);
        await expect(recordTitle.first()).toBeVisible({ timeout: 15000 });

        // Check if values match
        // Note: Lightning uses diverse DOM structures for detail pages, so we use selectors based on the displayed text

        // Assert Phone
        const displayedPhone = page.locator(`a[href^="tel:"], lightning-formatted-phone`).filter({ hasText: phone });
        await expect(displayedPhone.first()).toBeVisible();

        // Assert Industry
        const displayedIndustry = page.locator(`lightning-formatted-text:has-text("${industry}")`);
        await expect(displayedIndustry.first()).toBeVisible();
    });
});

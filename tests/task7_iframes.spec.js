import { test, expect } from '@playwright/test';

test.describe('Task 7: Handle iFrames', () => {
    test('Should interact with elements inside an iframe', async ({ page }) => {
        await page.goto('https://the-internet.herokuapp.com/iframe');

        const frame = page.frameLocator('#mce_0_ifr');
        const editorBody = frame.locator('#tinymce');

        // Ensure editor is editable
        await expect(editorBody).toBeEditable();

        // Replace content directly (no clear needed)
        await editorBody.fill('Hello from Playwright inside an iframe!');

        await expect(editorBody).toHaveText('Hello from Playwright inside an iframe!');
    });
});
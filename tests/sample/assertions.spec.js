import { test, expect } from '@playwright/test';

test.describe('Playwright Assertions Practice', () => {

    test('Demonstrating all 10 common assertions on a live demo app', async ({ page }) => {
        // Navigate to Playwright's official Demo Todo app
        await page.goto('https://demo.playwright.dev/todomvc/#/');

        // 4️⃣ toHaveURL() — Validate Page URL
        // Exact match
        await expect(page).toHaveURL('https://demo.playwright.dev/todomvc/#/');
        // Regex/Partial match
        await expect(page).toHaveURL(/todomvc/);

        // 5️⃣ toHaveTitle() — Page Title Check
        // Exact match
        await expect(page).toHaveTitle('React • TodoMVC');
        // Regex/Partial match
        await expect(page).toHaveTitle(/TodoMVC/);

        // 1️⃣ toBeVisible() — Check Element Visibility
        const newTodoInput = page.locator('.new-todo');
        // The input field should be visible right away on the page.
        await expect(newTodoInput).toBeVisible();

        // 6️⃣ toBeEnabled() / toBeDisabled()
        // The input field should be ready for typing.
        await expect(newTodoInput).toBeEnabled();

        // (Note: To show toBeDisabled(), typically you would target an inactive submit button)
        // Example: await expect(page.locator('#submit-button')).toBeDisabled();

        // 2️⃣ toHaveText() — Exact Text Validation
        const headerTitle = page.locator('.header h1');
        await expect(headerTitle).toHaveText('todos');

        // 3️⃣ toContainText() — Partial Text 
        // "todos" contains the word "todo"
        await expect(headerTitle).toContainText('todo');

        // 8️⃣ toHaveValue() — Input Field Value
        await newTodoInput.fill('Learn Playwright Assertions');
        await expect(newTodoInput).toHaveValue('Learn Playwright Assertions');

        // Hit enter to add the todo
        await newTodoInput.press('Enter');

        // Add a second todo so we have multiple items
        await newTodoInput.fill('Master Automation');
        await newTodoInput.press('Enter');

        // 9️⃣ toHaveCount() — Multiple Elements
        const todoItems = page.locator('.todo-list li');
        // We added 2 items, so there should be exactly 2 list elements
        await expect(todoItems).toHaveCount(2);

        // 🔟 toBeHidden() — Element Not Visible
        const clearCompletedButton = page.locator('.clear-completed');
        // We haven't completed any tasks yet, so the "Clear completed" button should be hidden
        await expect(clearCompletedButton).toBeHidden();

        // 7️⃣ toBeChecked() — Checkbox / Radio
        const firstTodoCheckbox = page.locator('.todo-list li .toggle').first();
        // Check off the first item
        await firstTodoCheckbox.check();
        // Verify the checkbox is actually checked
        await expect(firstTodoCheckbox).toBeChecked();

        // Just to close the loop: checking the item reveals the "Clear completed" button
        await expect(clearCompletedButton).toBeVisible();
    });
});

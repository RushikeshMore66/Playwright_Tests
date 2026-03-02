

import { test, expect } from '@playwright/test';

test('go to homepage', async ({ page }) => {
  await page.goto('/');
});


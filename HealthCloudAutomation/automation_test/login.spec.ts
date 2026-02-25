import { test, expect } from '@playwright/test';

test('Login to Salesforce Health Cloud', async ({ page }) => {
    await page.goto('https://login.salesforce.com');
    await page.fill('input[name="username"]', process.env.SF_USERNAME!);
    await page.fill('input[name="password"]', process.env.SF_PASSWORD!);
    await page.click('button[name="Login"]');
    await expect(page).toHaveURL(/home/);
});
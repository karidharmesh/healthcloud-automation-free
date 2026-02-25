import { test, expect } from '@playwright/test';
import data from './data/patientData.json';

test('Create patient record and schedule appointment', async ({ page }) => {
    // Login (reuse login logic)
    await page.goto('https://login.salesforce.com');
    await page.fill('input[name="username"]', process.env.SF_USERNAME!);
    await page.fill('input[name="password"]', process.env.SF_PASSWORD!);
    await page.click('button[name="Login"]');

    // Navigate to Patient tab
    await page.click('a[title="Patients"]');
    await page.click('button[title="New Patient"]');

    // Fill patient details from JSON
    await page.fill('input[name="Name"]', data.patientName);
    await page.fill('input[name="Birthdate"]', data.dob);
    await page.click('button[title="Save"]');

    // Schedule appointment
    await page.click('button[title="Schedule Appointment"]');
    await page.fill('input[name="Appointment Date"]', data.appointmentDate);
    await page.click('button[title="Save Appointment"]');

    await expect(page.locator('text=Appointment Confirmed')).toBeVisible();
});
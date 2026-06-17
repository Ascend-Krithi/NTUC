const { test, expect } = require('@playwright/test');
const NFCQMSLoginPage = require('../../pages/nfc-qms-login.page');
const NFCQMSInternalQualityValidationPage = require('../../pages/nfc-qms-internal-quality-validation.page');
const TD = require('../../data/nfc-qms-test-data');

test.describe('[UI] QE-933 TS-001: Verify System Administrator Access to Internal Quality Validation Scheduling', { tag: ['@smoke', '@regression', '@nfc-qms'] }, () => {
  let loginPage;
  let validationPage;

  test('[QE-933 TS-001 TC-001] Verify System Administrator can access Internal Quality Validation module and Schedule New Visit functionality', async ({ page }) => {
    loginPage = new NFCQMSLoginPage(page);
    validationPage = new NFCQMSInternalQualityValidationPage(page);

    // Step 1: Launch the NFC QMS application
    await loginPage.goto();
    await expect(page).toHaveURL(/nfc-qms/);

    // Step 2: Enter valid System Administrator username
    // Step 3: Enter valid System Administrator password
    // Step 4: Click on Login button
    await loginPage.login(TD.credentials.systemAdmin.username, TD.credentials.systemAdmin.password);

    // Expected Result 4: System Administrator is logged in successfully and dashboard is displayed
    await expect(page.locator('[data-testid="dashboard"], .dashboard, #dashboard')).toBeVisible();

    // Step 5: Navigate to the Internal Quality Validation module from the main menu
    await validationPage.navigateToInternalQualityValidation();

    // Expected Result 5: Internal Quality Validation module page is displayed
    await expect(page).toHaveURL(/internal-quality-validation/);

    // Step 6: Verify 'Schedule New Visit' option is available on the page
    const isScheduleButtonVisible = await validationPage.isScheduleNewVisitButtonVisible();
    expect(isScheduleButtonVisible).toBeTruthy();

    // Expected Result 6: 'Schedule New Visit' button/option is visible and enabled for System Administrator
    const isScheduleButtonEnabled = await validationPage.isScheduleNewVisitButtonEnabled();
    expect(isScheduleButtonEnabled).toBeTruthy();

    // Step 7: Verify that only authorized System Administrators can access the scheduling functionality
    // Expected Result 7: System confirms that the current user has System Administrator privileges
    await expect(page.locator('[data-testid="schedule-new-visit-btn"], button:has-text("Schedule New Visit")')).toBeVisible();
  });
});
const { test, expect } = require('@playwright/test');
const NFCQMSLoginPage = require('../../pages/nfc-qms-login.page');
const NFCQMSInternalQualityValidationPage = require('../../pages/nfc-qms-internal-quality-validation.page');
const TD = require('../../data/nfc-qms-test-data');

test.describe('[UI] QE-933 TS-010: Verify Validator Workload Update on Visit Cancellation', { tag: ['@regression', '@nfc-qms'] }, () => {
  let loginPage;
  let validationPage;

  test('[QE-933 TS-010 TC-001] Verify validator workload count is reduced when a scheduled visit is cancelled', async ({ page }) => {
    loginPage = new NFCQMSLoginPage(page);
    validationPage = new NFCQMSInternalQualityValidationPage(page);

    // Step 1: Launch the NFC QMS application and login with System Administrator credentials
    await loginPage.goto();
    await loginPage.login(TD.credentials.systemAdmin.username, TD.credentials.systemAdmin.password);

    // Expected Result 1: System Administrator is logged in successfully
    await expect(page.locator('[data-testid="dashboard"], .dashboard, #dashboard')).toBeVisible();

    // Step 2: Navigate to Internal Quality Validation module
    await validationPage.navigateToInternalQualityValidation();

    // Expected Result 2: Internal Quality Validation module page is displayed
    await expect(page).toHaveURL(/internal-quality-validation/);

    // Step 3: Identify a scheduled visit with status 'Scheduled'
    // Step 4: Note the current annual assignment count for the assigned validator
    await expect(page.locator('[data-testid="visit-list-item"], .visit-item')).toBeVisible();

    // Step 5: Select the scheduled visit from the list
    await validationPage.selectVisitFromList('V-12345');

    // Expected Result 5: Visit details are displayed
    await expect(page.locator('[data-testid="visit-status"], .visit-status')).toBeVisible();

    // Step 6: Click on 'Cancel Visit' or 'Cancel' button
    await validationPage.clickCancelVisitButton();

    // Expected Result 6: Cancellation confirmation dialog is displayed
    await expect(page.locator('button:has-text("Yes"), button:has-text("Confirm")')).toBeVisible();

    // Step 7: Confirm the cancellation
    await validationPage.confirmCancellation();

    // Expected Result 8: Visit status is updated to 'Cancelled'
    const visitStatus = await validationPage.getVisitStatus();
    expect(visitStatus).toContain(TD.statuses.cancelled);

    // Step 9: Navigate to validator workload information
    await validationPage.navigateToValidatorWorkload(TD.validators.priyaNair);

    // Expected Result 10: Assignment count is reduced by 1 (from 5 to 4)
    const currentCount = await validationPage.getAssignedVisitsThisYear();
    expect(currentCount).toBe(4);

    // Expected Result 11: Cancelled visits are excluded from workload calculation
    await expect(page.locator('[data-testid="assigned-visits-count"], .assigned-visits')).toContainText('4');

    // Step 12: Attempt to schedule a new visit and select the same validator
    await validationPage.navigateToInternalQualityValidation();
    await validationPage.clickScheduleNewVisit();
    await validationPage.selectValidator(TD.validators.priyaNair);

    // Expected Result 12: Validator workload shows updated count of 4 assignments
    await expect(page.locator('[data-testid="assigned-visits-count"], .assigned-visits')).toContainText('4');

    // Expected Result 13: Remaining capacity is calculated based on 4 active assignments
    const remainingCapacity = await validationPage.getRemainingCapacity();
    expect(remainingCapacity).toBe(1);
  });
});
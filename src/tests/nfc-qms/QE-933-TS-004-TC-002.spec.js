const { test, expect } = require('@playwright/test');
const NFCQMSLoginPage = require('../../pages/nfc-qms-login.page');
const NFCQMSInternalQualityValidationPage = require('../../pages/nfc-qms-internal-quality-validation.page');
const TD = require('../../data/nfc-qms-test-data');

test.describe('[UI] QE-933 TS-004: Verify Visit Date Validation - Restricted Period', { tag: ['@regression', '@nfc-qms'] }, () => {
  let loginPage;
  let validationPage;

  test('[QE-933 TS-004 TC-002] Verify system validates and rejects dates in restricted scheduling periods', async ({ page }) => {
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

    // Step 3: Click on 'Schedule New Visit' button
    await validationPage.clickScheduleNewVisit();

    // Expected Result 3: Visit scheduling form is displayed
    await expect(page.locator('form[data-testid="visit-scheduling-form"], .visit-scheduling-form, form')).toBeVisible();

    // Step 4: Enter a date that falls in a closed or restricted scheduling period
    await validationPage.enterVisitDate(TD.dates.restrictedDate);

    // Step 5: Tab out or click outside the Visit Date field to trigger validation
    await validationPage.clickOutsideVisitDateField();
    await page.waitForTimeout(1000);

    // Expected Result 6: Error message is displayed indicating restricted period
    const isErrorVisible = await validationPage.isValidationErrorVisible();
    expect(isErrorVisible).toBeTruthy();

    const errorMessage = await validationPage.getValidationErrorMessage();
    expect(errorMessage).toContain('closed/restricted scheduling period');

    // Step 7: Verify that the form cannot be saved with restricted date
    const isSaveDisabled = await validationPage.isSaveButtonDisabled();
    expect(isSaveDisabled).toBeTruthy();
  });
});
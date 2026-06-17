const { test, expect } = require('@playwright/test');
const NFCQMSLoginPage = require('../../pages/nfc-qms-login.page');
const NFCQMSInternalQualityValidationPage = require('../../pages/nfc-qms-internal-quality-validation.page');
const TD = require('../../data/nfc-qms-test-data');

test.describe('[UI] QE-933 TS-008: Verify Advisory Warning for EP Validator on Commendation Centre', { tag: ['@regression', '@nfc-qms'] }, () => {
  let loginPage;
  let validationPage;

  test('[QE-933 TS-008 TC-001] Verify system displays advisory warning when EP-level validator is assigned to Commendation-level centre', async ({ page }) => {
    loginPage = new NFCQMSLoginPage(page);
    validationPage = new NFCQMSInternalQualityValidationPage(page);

    // Step 1: Launch the NFC QMS application and login with System Administrator credentials
    await loginPage.goto();
    await loginPage.login(TD.credentials.systemAdmin.username, TD.credentials.systemAdmin.password);

    // Expected Result 1: System Administrator is logged in successfully
    await expect(page.locator('[data-testid="dashboard"], .dashboard, #dashboard')).toBeVisible();

    // Step 2: Navigate to Internal Quality Validation module
    await validationPage.navigateToInternalQualityValidation();

    // Step 3: Click on 'Schedule New Visit' button
    await validationPage.clickScheduleNewVisit();

    // Step 4: Select a Commendation-level preschool centre
    await validationPage.clickPreschoolCentreField();
    await validationPage.selectPreschoolCentre(TD.centres.meadowKids);

    // Step 5: Enter valid visit date and times
    await validationPage.enterVisitDate(TD.dates.validDate4);
    await validationPage.enterVisitStartTime(TD.times.startTime);
    await validationPage.enterVisitEndTime(TD.times.endTime5PM);

    // Step 6: Select visit type as Commendation
    await validationPage.selectVisitType(TD.visitTypes.commendation);

    // Step 7: Navigate to validator assignment section and select an EP validator
    await validationPage.selectValidator(TD.validators.jamesTan);

    // Expected Result 7: EP validator is selected
    await expect(page.locator(`option:has-text("${TD.validators.jamesTan}")`)).toBeVisible();

    // Step 8: Verify that advisory warning message is displayed
    const isWarningVisible = await validationPage.isWorkloadWarningVisible();
    expect(isWarningVisible).toBeTruthy();

    const warningMessage = await validationPage.getWorkloadWarningMessage();
    expect(warningMessage).toContain('Advisory');
    expect(warningMessage).toContain('EP-level validator');
    expect(warningMessage).toContain('Commendation-level centre');

    // Step 9: Verify that the warning clearly identifies the validator qualification mismatch
    expect(warningMessage).toContain('James Tan (EP)');
    expect(warningMessage).toContain('Commendation');

    // Step 10: Verify that the warning is visible before the visit is saved
    await expect(page.locator('.warning-message, .workload-warning, [data-testid="workload-warning"], .alert-warning')).toBeVisible();
  });
});
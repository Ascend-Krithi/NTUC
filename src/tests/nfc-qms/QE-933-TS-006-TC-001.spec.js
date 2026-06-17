const { test, expect } = require('@playwright/test');
const NFCQMSLoginPage = require('../../pages/nfc-qms-login.page');
const NFCQMSInternalQualityValidationPage = require('../../pages/nfc-qms-internal-quality-validation.page');
const TD = require('../../data/nfc-qms-test-data');

test.describe('[UI] QE-933 TS-006: Verify Workload Warning for Validator Reaching Annual Limit', { tag: ['@regression', '@nfc-qms'] }, () => {
  let loginPage;
  let validationPage;

  test('[QE-933 TS-006 TC-001] Verify system displays warning when validator assignment will reach annual workload limit', async ({ page }) => {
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

    // Step 4: Select preschool centre for Certification visit
    await validationPage.clickPreschoolCentreField();
    await validationPage.selectPreschoolCentre(TD.centres.sunshinePlayhouse);

    // Step 5: Enter valid visit date and times
    await validationPage.enterVisitDate(TD.dates.validDate2);
    await validationPage.enterVisitStartTime(TD.times.startTime);
    await validationPage.enterVisitEndTime(TD.times.endTime);

    // Step 6: Select visit type as Certification
    await validationPage.selectVisitType(TD.visitTypes.certification);

    // Step 7: Navigate to validator assignment section and select validator with 4 existing assignments
    await validationPage.selectValidator(TD.validators.priyaNair);

    // Expected Result 8: Validator is selected and workload information is displayed
    await expect(page.locator('[data-testid="validator-workload"], .validator-workload')).toBeVisible();

    // Step 9: Verify that workload warning message is displayed before saving
    const isWarningVisible = await validationPage.isWorkloadWarningVisible();
    expect(isWarningVisible).toBeTruthy();

    const warningMessage = await validationPage.getWorkloadWarningMessage();
    expect(warningMessage).toContain('Warning');
    expect(warningMessage).toContain('annual workload limit');

    // Step 10: Verify that the warning clearly indicates which validator will reach the limit
    expect(warningMessage).toContain('Priya Nair');
    expect(warningMessage).toContain('Current Assignments: 4');
    expect(warningMessage).toContain('Annual Limit: 5');

    // Step 11: Verify that the warning is visible before the visit is saved
    await expect(page.locator('.warning-message, .workload-warning, [data-testid="workload-warning"]')).toBeVisible();
  });
});
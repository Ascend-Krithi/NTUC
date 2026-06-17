const { test, expect } = require('@playwright/test');
const NFCQMSLoginPage = require('../../pages/nfc-qms-login.page');
const NFCQMSInternalQualityValidationPage = require('../../pages/nfc-qms-internal-quality-validation.page');
const TD = require('../../data/nfc-qms-test-data');

test.describe('[UI] QE-933 TS-007: Verify Workload Warning for Validator Exceeding Validation Days Limit', { tag: ['@regression', '@nfc-qms'] }, () => {
  let loginPage;
  let validationPage;

  test('[QE-933 TS-007 TC-001] Verify system displays warning when validator assignment will exceed annual validation days limit', async ({ page }) => {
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
    await validationPage.enterVisitDate(TD.dates.validDate3);
    await validationPage.enterVisitStartTime(TD.times.startTime);
    await validationPage.enterVisitEndTime(TD.times.endTime5PM);

    // Step 6: Select visit type as Commendation (2 days duration)
    await validationPage.selectVisitType(TD.visitTypes.commendation);

    // Step 7: Navigate to validator assignment section and select a validator with 7 days assigned
    await validationPage.selectValidator(TD.validators.priyaNair);

    // Expected Result 7: Validator is selected and current workload shows 7 validation days
    await expect(page.locator('[data-testid="validator-workload"], .validator-workload')).toBeVisible();

    // Step 8: Verify that workload warning message is displayed before saving
    const isWarningVisible = await validationPage.isWorkloadWarningVisible();
    expect(isWarningVisible).toBeTruthy();

    const warningMessage = await validationPage.getWorkloadWarningMessage();
    expect(warningMessage).toContain('Warning');
    expect(warningMessage).toContain('exceed');
    expect(warningMessage).toContain('annual validation days limit');

    // Step 9: Verify that the warning indicates by how many days the limit will be exceeded
    expect(warningMessage).toContain('Current Days: 7');
    expect(warningMessage).toContain('Annual Limit: 8');
    expect(warningMessage).toContain('New Assignment: 2 days');
    expect(warningMessage).toContain('Total: 9 days');

    // Step 10: Verify that the warning is visible before the visit is saved
    await expect(page.locator('.warning-message, .workload-warning, [data-testid="workload-warning"]')).toBeVisible();
  });
});
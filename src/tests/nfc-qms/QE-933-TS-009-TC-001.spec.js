const { test, expect } = require('@playwright/test');
const NFCQMSLoginPage = require('../../pages/nfc-qms-login.page');
const NFCQMSInternalQualityValidationPage = require('../../pages/nfc-qms-internal-quality-validation.page');
const TD = require('../../data/nfc-qms-test-data');

test.describe('[UI] QE-933 TS-009: Verify Administrator Override and Audit Trail for Workload Warnings', { tag: ['@regression', '@nfc-qms'] }, () => {
  let loginPage;
  let validationPage;

  test('[QE-933 TS-009 TC-001] Verify System Administrator can override workload warnings and audit trail is created', async ({ page }) => {
    loginPage = new NFCQMSLoginPage(page);
    validationPage = new NFCQMSInternalQualityValidationPage(page);

    // Step 1: Launch the NFC QMS application and login with System Administrator credentials
    await loginPage.goto();
    await loginPage.login(TD.credentials.systemAdmin.username, TD.credentials.systemAdmin.password);

    // Expected Result 1: System Administrator with override permission is logged in
    await expect(page.locator('[data-testid="dashboard"], .dashboard, #dashboard')).toBeVisible();

    // Step 2: Navigate to Internal Quality Validation module
    await validationPage.navigateToInternalQualityValidation();

    // Step 3: Click on 'Schedule New Visit' button
    await validationPage.clickScheduleNewVisit();

    // Step 4: Select preschool centre
    await validationPage.clickPreschoolCentreField();
    await validationPage.selectPreschoolCentre(TD.centres.sunshinePlayhouse);

    // Step 5: Enter valid visit date and times
    await validationPage.enterVisitDate(TD.dates.validDate5);
    await validationPage.enterVisitStartTime(TD.times.startTime);
    await validationPage.enterVisitEndTime(TD.times.endTime);

    // Step 6: Select visit type
    await validationPage.selectVisitType(TD.visitTypes.certification);

    // Step 7: Select a validator who will exceed their annual workload limit
    await validationPage.selectValidator(TD.validators.priyaNair);

    // Expected Result 8: Validator is selected and workload warning is displayed
    const isWarningVisible = await validationPage.isWorkloadWarningVisible();
    expect(isWarningVisible).toBeTruthy();

    // Step 9: Verify that workload warning message is displayed with override option
    await expect(page.locator('button:has-text("Override"), button:has-text("Proceed Anyway")')).toBeVisible();

    // Step 10: Verify that the warning remains visible during confirmation
    await expect(page.locator('.warning-message, .workload-warning, [data-testid="workload-warning"]')).toBeVisible();

    // Step 11: Click on 'Override' or 'Proceed Anyway' button
    await validationPage.clickOverrideButton();

    // Step 12: Click on 'Save' or 'Schedule Visit' button
    await validationPage.clickSaveButton();

    // Expected Result 13: Success message is displayed
    const isSuccessVisible = await validationPage.isSuccessMessageVisible();
    expect(isSuccessVisible).toBeTruthy();

    const successMessage = await validationPage.getSuccessMessage();
    expect(successMessage).toContain('Visit scheduled successfully');

    // Expected Result 14: Visit status is set to 'Scheduled'
    const visitStatus = await validationPage.getVisitStatus();
    expect(visitStatus).toContain(TD.statuses.scheduled);

    // Expected Result 15: Validator's annual assignment count is updated
    await expect(page.locator('[data-testid="assigned-visits-count"], .assigned-visits')).toBeVisible();

    // Step 16: Navigate to audit trail/audit log section
    await validationPage.navigateToAuditTrail();

    // Expected Result 17: Audit trail page is displayed
    await expect(page).toHaveURL(/audit/);

    // Step 18-22: Verify audit entry contains all required details
    const auditDetails = await validationPage.getAuditEntryDetails();
    expect(auditDetails).toContain(TD.credentials.systemAdmin.username);
    expect(auditDetails).toContain(TD.centres.sunshinePlayhouse);
    expect(auditDetails).toContain('Override');
    expect(auditDetails).toContain('Workload limit exceeded');
  });
});
const { test, expect } = require('@playwright/test');
const NFCQMSLoginPage = require('../../pages/nfc-qms-login.page');
const NFCQMSInternalQualityValidationPage = require('../../pages/nfc-qms-internal-quality-validation.page');
const TD = require('../../data/nfc-qms-test-data');

test.describe('[UI] QE-933 TS-005: Verify Validator Workload Information Display', { tag: ['@regression', '@nfc-qms'] }, () => {
  let loginPage;
  let validationPage;

  test('[QE-933 TS-005 TC-001] Verify system displays validator workload information including annual assignment count, limit, and remaining capacity', async ({ page }) => {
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

    // Step 4: Select a preschool centre from the dropdown
    await validationPage.clickPreschoolCentreField();
    await validationPage.selectPreschoolCentre(TD.centres.sunshinePlayhouse);

    // Step 5: Enter a valid visit date
    await validationPage.enterVisitDate(TD.dates.validDate1);

    // Step 6: Enter visit start and end time
    await validationPage.enterVisitStartTime(TD.times.startTime);
    await validationPage.enterVisitEndTime(TD.times.endTime);

    // Step 7: Select visit type
    await validationPage.selectVisitType(TD.visitTypes.certification);

    // Step 8: Navigate to the validator assignment section and click on validator selection field
    // Step 9: Select validator 'Priya Nair (CQM)' from the list
    await validationPage.selectValidator(TD.validators.priyaNair);

    // Expected Result 9: Validator 'Priya Nair (CQM)' is selected
    await expect(page.locator(`option:has-text("${TD.validators.priyaNair}")`)).toBeVisible();

    // Step 10: Verify that the system displays the validator's current annual assignment count
    const assignedVisits = await validationPage.getAssignedVisitsThisYear();
    expect(assignedVisits).toBe(4);

    // Step 11: Verify that the system displays the configured annual assignment limit
    const annualLimit = await validationPage.getAnnualLimit();
    expect(annualLimit).toBe(5);

    // Step 12: Verify that the system displays the remaining available assignment capacity
    const remainingCapacity = await validationPage.getRemainingCapacity();
    expect(remainingCapacity).toBe(1);

    // Step 13: Verify that the workload calculation automatically excludes cancelled visits
    await expect(page.locator('[data-testid="assigned-visits-count"], .assigned-visits')).toContainText('4');
  });
});
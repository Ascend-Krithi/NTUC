const { test, expect } = require('@playwright/test');
const NFCQMSLoginPage = require('../../pages/nfc-qms-login.page');
const NFCQMSInternalQualityValidationPage = require('../../pages/nfc-qms-internal-quality-validation.page');
const TD = require('../../data/nfc-qms-test-data');

test.describe('[UI] QE-933 TS-002: Verify Mandatory and Optional Fields in Visit Scheduling Form', { tag: ['@smoke', '@regression', '@nfc-qms'] }, () => {
  let loginPage;
  let validationPage;

  test('[QE-933 TS-002 TC-001] Verify all mandatory and optional fields are present and properly marked in the visit scheduling form', async ({ page }) => {
    loginPage = new NFCQMSLoginPage(page);
    validationPage = new NFCQMSInternalQualityValidationPage(page);

    // Step 1: Launch the NFC QMS application and login with System Administrator credentials
    await loginPage.goto();
    await loginPage.login(TD.credentials.systemAdmin.username, TD.credentials.systemAdmin.password);

    // Expected Result 1: System Administrator is logged in successfully
    await expect(page.locator('[data-testid="dashboard"], .dashboard, #dashboard')).toBeVisible();

    // Step 2: Navigate to Internal Quality Validation module
    await validationPage.navigateToInternalQualityValidation();

    // Expected Result 2: Internal Quality Validation scheduling screen is displayed
    await expect(page).toHaveURL(/internal-quality-validation/);

    // Step 3: Click on 'Schedule New Visit' button
    await validationPage.clickScheduleNewVisit();

    // Expected Result 3: Visit scheduling form is displayed
    const isFormVisible = await validationPage.isVisitSchedulingFormVisible();
    expect(isFormVisible).toBeTruthy();

    // Step 4: Verify 'Preschool Centre' field is present and marked as mandatory
    const isPreschoolCentreVisible = await validationPage.isPreschoolCentreFieldVisible();
    expect(isPreschoolCentreVisible).toBeTruthy();
    const isPreschoolCentreMandatory = await validationPage.isPreschoolCentreFieldMandatory();
    expect(isPreschoolCentreMandatory).toBeTruthy();

    // Step 5: Verify 'Visit Date' field is present and marked as mandatory
    const isVisitDateVisible = await validationPage.isVisitDateFieldVisible();
    expect(isVisitDateVisible).toBeTruthy();
    const isVisitDateMandatory = await validationPage.isVisitDateFieldMandatory();
    expect(isVisitDateMandatory).toBeTruthy();

    // Step 6: Verify 'Visit Start Time' field is present
    const isStartTimeVisible = await validationPage.isVisitStartTimeFieldVisible();
    expect(isStartTimeVisible).toBeTruthy();

    // Step 7: Verify 'Visit End Time' field is present
    const isEndTimeVisible = await validationPage.isVisitEndTimeFieldVisible();
    expect(isEndTimeVisible).toBeTruthy();

    // Step 8: Verify 'Visit Type' field is present and marked as mandatory
    const isVisitTypeVisible = await validationPage.isVisitTypeFieldVisible();
    expect(isVisitTypeVisible).toBeTruthy();
    const isVisitTypeMandatory = await validationPage.isVisitTypeFieldMandatory();
    expect(isVisitTypeMandatory).toBeTruthy();

    // Step 9: Verify 'Assigned Validator(s)' field is present and marked as mandatory
    const isValidatorVisible = await validationPage.isAssignedValidatorFieldVisible();
    expect(isValidatorVisible).toBeTruthy();
    const isValidatorMandatory = await validationPage.isAssignedValidatorFieldMandatory();
    expect(isValidatorMandatory).toBeTruthy();

    // Step 10: Verify 'Comments/Notes' field is present and marked as optional
    const isCommentsVisible = await validationPage.isCommentsNotesFieldVisible();
    expect(isCommentsVisible).toBeTruthy();
    const isCommentsOptional = await validationPage.isCommentsNotesFieldOptional();
    expect(isCommentsOptional).toBeTruthy();

    // Step 11: Verify all mandatory fields are clearly identified
    await expect(page.locator('label:has-text("Preschool Centre")')).toBeVisible();
    await expect(page.locator('label:has-text("Visit Date")')).toBeVisible();
    await expect(page.locator('label:has-text("Visit Type")')).toBeVisible();
    await expect(page.locator('label:has-text("Assigned Validator")')).toBeVisible();
  });
});
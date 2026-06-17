const { test, expect } = require('@playwright/test');
const NFCQMSLoginPage = require('../../pages/nfc-qms-login.page');
const NFCQMSInternalQualityValidationPage = require('../../pages/nfc-qms-internal-quality-validation.page');
const TD = require('../../data/nfc-qms-test-data');

test.describe('[UI] QE-933 TS-003: Verify Preschool Centre Selection Functionality', { tag: ['@smoke', '@regression', '@nfc-qms'] }, () => {
  let loginPage;
  let validationPage;

  test('[QE-933 TS-003 TC-001] Verify System Administrator can search and select active preschool centres', async ({ page }) => {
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

    // Step 4: Click on the 'Preschool Centre' field or search icon
    await validationPage.clickPreschoolCentreField();

    // Expected Result 4: Preschool centre search/selection interface is displayed
    const isSearchInterfaceVisible = await validationPage.isPreschoolCentreSearchInterfaceVisible();
    expect(isSearchInterfaceVisible).toBeTruthy();

    // Step 5: Verify that the system displays a list of active preschool centres
    const isCentreListVisible = await validationPage.isPreschoolCentreListVisible();
    expect(isCentreListVisible).toBeTruthy();

    // Step 6: Search for the preschool centre using search functionality
    await validationPage.searchPreschoolCentre(TD.searchTerms.sunshinePlayhouse);

    // Expected Result 6: Search results display matching active preschool centres
    await expect(page.locator(`text=${TD.centres.sunshinePlayhouse}`)).toBeVisible();

    // Step 7: Select 'Sunshine Playhouse (Certification)' from the list
    await validationPage.selectPreschoolCentre(TD.centres.sunshinePlayhouse);

    // Expected Result 7: 'Sunshine Playhouse (Certification)' is selected and populated
    const selectedCentre = await validationPage.getSelectedPreschoolCentre();
    expect(selectedCentre).toContain('Sunshine Playhouse');

    // Step 8: Verify the selected centre details are displayed correctly
    await expect(page.locator(`text=${TD.centres.sunshinePlayhouse}`)).toBeVisible();
  });
});
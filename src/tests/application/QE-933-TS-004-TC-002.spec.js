const { test, expect } = require('@playwright/test');
const NFCQMSLoginPage = require('../../pages/nfc-qms-login.page');
const NFCQMSDashboardPage = require('../../pages/nfc-qms-dashboard.page');
const NFCQMSIQVPage = require('../../pages/nfc-qms-iqv.page');
const TD = require('../../data/nfc-qms-test-data');

test.describe('QE-933 TS-004 TC-002: Mandatory field validation for Visit Date when scheduling a visit', () => {
  let loginPage;
  let dashboardPage;
  let iqvPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new NFCQMSLoginPage(page);
    dashboardPage = new NFCQMSDashboardPage(page);
    iqvPage = new NFCQMSIQVPage(page);
  });

  test('Mandatory field validation for Visit Date when scheduling a visit', async ({ page }) => {
    try {
      // Step 1: Launch the NFC QMS application
      await loginPage.goto();
      await expect(page).toHaveURL(TD.urlPatterns.login);

      // Step 2: Login with valid System Administrator credentials
      await loginPage.login(TD.users.systemAdmin.username, TD.users.systemAdmin.password);
      const isDashboardLoaded = await dashboardPage.isDashboardLoaded();
      await expect(isDashboardLoaded).toBe(true);

      // Step 3: Navigate to the Internal Quality Validation module
      await dashboardPage.navigateToInternalQualityValidation();
      const isIQVPageLoaded = await iqvPage.isPageLoaded();
      await expect(isIQVPageLoaded).toBe(true);

      // Step 4: Click on 'Schedule New Visit' button
      await iqvPage.clickScheduleNewVisit();

      // Step 5: Leave Visit Date field empty and fill other mandatory fields
      await iqvPage.selectPreschoolCentre(TD.preschoolCentres.sunshinePlayhouse);
      await iqvPage.enterVisitStartTime('09:00');
      await iqvPage.enterVisitEndTime('17:00');
      await iqvPage.selectVisitType(TD.visitTypes.certification);
      await iqvPage.selectValidator(TD.validators.priyaNair);

      // Step 6: Attempt to click 'Save' or 'Schedule Visit' button
      await iqvPage.clickSave();
      
      // Step 7: Verify visit is not created and validation error is displayed
      const isValidationErrorVisible = await iqvPage.isValidationErrorVisible();
      await expect(isValidationErrorVisible).toBe(true);
      const errorText = await iqvPage.getValidationErrorText();
      await expect(errorText).toMatch(/visit date is required/i);

    } catch (error) {
      console.error('Test failed with error:', error);
      throw error;
    }
  });
});
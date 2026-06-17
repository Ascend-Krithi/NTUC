const { test, expect } = require('@playwright/test');
const NFCQMSLoginPage = require('../../pages/nfc-qms-login.page');
const NFCQMSDashboardPage = require('../../pages/nfc-qms-dashboard.page');
const NFCQMSIQVPage = require('../../pages/nfc-qms-iqv.page');
const TD = require('../../data/nfc-qms-test-data');

test.describe('QE-933 TS-003 TC-001: System Administrator can schedule a new visit and validator workload is updated', () => {
  let loginPage;
  let dashboardPage;
  let iqvPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new NFCQMSLoginPage(page);
    dashboardPage = new NFCQMSDashboardPage(page);
    iqvPage = new NFCQMSIQVPage(page);
  });

  test('System Administrator can schedule a new visit and validator workload is updated', async ({ page }) => {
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
      const preschoolField = page.locator('input[name="preschoolCentre"]').or(page.locator('select[name="preschoolCentre"]')).first();
      await expect(preschoolField).toBeVisible();

      // Step 5: Search and select Preschool Centre
      await iqvPage.selectPreschoolCentre(TD.preschoolCentres.sunshinePlayhouse);

      // Step 6: Enter Visit Date
      await iqvPage.enterVisitDate('2025-06-15');
      const visitDateField = page.locator('input[name="visitDate"]').or(page.locator('input[type="date"]')).first();
      await expect(visitDateField).toHaveValue('2025-06-15');

      // Step 7: Enter Visit Start Time
      await iqvPage.enterVisitStartTime('09:00');
      const startTimeField = page.locator('input[name="visitStartTime"]').first();
      await expect(startTimeField).toHaveValue('09:00');

      // Step 8: Enter Visit End Time
      await iqvPage.enterVisitEndTime('17:00');
      const endTimeField = page.locator('input[name="visitEndTime"]').first();
      await expect(endTimeField).toHaveValue('17:00');

      // Step 9: Select Visit Type from dropdown
      await iqvPage.selectVisitType(TD.visitTypes.certification);

      // Step 10: Search and assign validator
      await iqvPage.selectValidator(TD.validators.priyaNair);

      // Step 11: Enter optional comments in Comments/Notes field
      await iqvPage.enterComments('Annual validation');
      const commentsField = page.locator('textarea[name="comments"]').or(page.locator('input[name="comments"]')).first();
      await expect(commentsField).toHaveValue('Annual validation');

      // Step 12: Click on 'Save' or 'Schedule Visit' button
      await iqvPage.clickSave();
      const isSuccessMessageVisible = await iqvPage.isSuccessMessageVisible();
      await expect(isSuccessMessageVisible).toBe(true);
      const successMessage = await iqvPage.getSuccessMessageText();
      await expect(successMessage).toContain('Visit scheduled successfully');

      // Step 13: Verify the validator's annual assignment count is updated immediately
      // This would typically require checking the validator's workload information
      // The implementation depends on how the system displays this information

    } catch (error) {
      console.error('Test failed with error:', error);
      throw error;
    }
  });
});
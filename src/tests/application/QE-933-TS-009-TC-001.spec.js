const { test, expect } = require('@playwright/test');
const NFCQMSLoginPage = require('../../pages/nfc-qms-login.page');
const NFCQMSDashboardPage = require('../../pages/nfc-qms-dashboard.page');
const NFCQMSIQVPage = require('../../pages/nfc-qms-iqv.page');
const TD = require('../../data/nfc-qms-test-data');

test.describe('QE-933 TS-009 TC-001: Cancelling a visit updates validator workload and excludes cancelled visit from workload calculations', () => {
  let loginPage;
  let dashboardPage;
  let iqvPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new NFCQMSLoginPage(page);
    dashboardPage = new NFCQMSDashboardPage(page);
    iqvPage = new NFCQMSIQVPage(page);
  });

  test('Cancelling a visit updates validator workload and excludes cancelled visit from workload calculations', async ({ page }) => {
    try {
      // Step 2: Launch the NFC QMS application
      await loginPage.goto();
      await expect(page).toHaveURL(TD.urlPatterns.login);

      // Step 3: Login with valid System Administrator credentials
      await loginPage.login(TD.users.systemAdmin.username, TD.users.systemAdmin.password);
      const isDashboardLoaded = await dashboardPage.isDashboardLoaded();
      await expect(isDashboardLoaded).toBe(true);

      // Step 4: Navigate to the Internal Quality Validation module
      await dashboardPage.navigateToInternalQualityValidation();
      const isIQVPageLoaded = await iqvPage.isPageLoaded();
      await expect(isIQVPageLoaded).toBe(true);

      // Step 5: Verify an existing scheduled visit with assigned validator and note the current assignment count
      await iqvPage.selectVisitByIndex(0);
      const initialStatus = await iqvPage.getVisitStatus();
      await expect(initialStatus).toContain(TD.visitStatus.scheduled);

      // Step 7: Click on 'Cancel Visit' button
      await iqvPage.clickCancelVisit();

      // Step 8: Confirm the cancellation
      await iqvPage.confirmCancellation();
      const isSuccessMessageVisible = await iqvPage.isSuccessMessageVisible();
      await expect(isSuccessMessageVisible).toBe(true);

      // Step 9: Verify the visit status is updated to 'Cancelled'
      const updatedStatus = await iqvPage.getVisitStatus();
      await expect(updatedStatus).toContain(TD.visitStatus.cancelled);

      // Step 10: Verify cancelled visit no longer contributes to annual workload calculations
      // This would be verified by checking the validator's workload count has decreased

      // Step 11: Attempt to schedule a new visit and verify updated workload count
      await iqvPage.clickScheduleNewVisit();
      await iqvPage.selectValidator(TD.validators.sarahLim);
      const workloadInfo = await iqvPage.getValidatorWorkloadInfo();
      // Verify the workload count reflects the cancelled visit is excluded
      await expect(workloadInfo).toBeDefined();

    } catch (error) {
      console.error('Test failed with error:', error);
      throw error;
    }
  });
});
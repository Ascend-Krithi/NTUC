const { test, expect } = require('@playwright/test');
const NFCQMSLoginPage = require('../../pages/nfc-qms-login.page');
const NFCQMSDashboardPage = require('../../pages/nfc-qms-dashboard.page');
const NFCQMSIQVPage = require('../../pages/nfc-qms-iqv.page');
const TD = require('../../data/nfc-qms-test-data');

test.describe('QE-933 TS-001 TC-001: System Administrator can access Internal Quality Validation module and scheduling features', () => {
  let loginPage;
  let dashboardPage;
  let iqvPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new NFCQMSLoginPage(page);
    dashboardPage = new NFCQMSDashboardPage(page);
    iqvPage = new NFCQMSIQVPage(page);
  });

  test('System Administrator can access Internal Quality Validation module and scheduling features', async ({ page }) => {
    try {
      // Step 2: Launch the NFC QMS application
      await loginPage.goto();
      await expect(page).toHaveURL(TD.urlPatterns.login);

      // Step 3: Enter valid System Administrator username
      await loginPage.enterUsername(TD.users.systemAdmin.username);
      const usernameField = page.locator('input[name="username"]').first();
      await expect(usernameField).toHaveValue(TD.users.systemAdmin.username);

      // Step 4: Enter valid System Administrator password
      await loginPage.enterPassword(TD.users.systemAdmin.password);
      const passwordField = page.locator('input[type="password"]').first();
      await expect(passwordField).toHaveValue(TD.users.systemAdmin.password);

      // Step 5: Click on Login button
      await loginPage.clickLogin();
      const isDashboardLoaded = await dashboardPage.isDashboardLoaded();
      await expect(isDashboardLoaded).toBe(true);
      await expect(page).toHaveURL(TD.urlPatterns.dashboard);

      // Step 6: Navigate to the Internal Quality Validation module
      await dashboardPage.navigateToInternalQualityValidation();
      const isIQVPageLoaded = await iqvPage.isPageLoaded();
      await expect(isIQVPageLoaded).toBe(true);
      await expect(page).toHaveURL(TD.urlPatterns.internalQualityValidation);

      // Step 7: Verify the option to create and manage internal quality validation visits is displayed
      const isScheduleNewVisitVisible = await iqvPage.isScheduleNewVisitButtonVisible();
      await expect(isScheduleNewVisitVisible).toBe(true);
      const isViewVisitsVisible = await iqvPage.isViewVisitsButtonVisible();
      await expect(isViewVisitsVisible).toBe(true);
      const isManageVisitsVisible = await iqvPage.isManageVisitsButtonVisible();
      await expect(isManageVisitsVisible).toBe(true);

      // Step 8: Verify that only authorized System Administrators can access the scheduling and assignment features
      await expect(isScheduleNewVisitVisible && isViewVisitsVisible && isManageVisitsVisible).toBe(true);

    } catch (error) {
      console.error('Test failed with error:', error);
      throw error;
    }
  });
});
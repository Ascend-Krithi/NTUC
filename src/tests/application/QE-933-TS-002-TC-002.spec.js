const { test, expect } = require('@playwright/test');
const NFCQMSLoginPage = require('../../pages/nfc-qms-login.page');
const NFCQMSDashboardPage = require('../../pages/nfc-qms-dashboard.page');
const NFCQMSIQVPage = require('../../pages/nfc-qms-iqv.page');
const TD = require('../../data/nfc-qms-test-data');

test.describe('QE-933 TS-002 TC-002: Principal user cannot access Internal Quality Validation scheduling and assignment features', () => {
  let loginPage;
  let dashboardPage;
  let iqvPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new NFCQMSLoginPage(page);
    dashboardPage = new NFCQMSDashboardPage(page);
    iqvPage = new NFCQMSIQVPage(page);
  });

  test('Principal user cannot access Internal Quality Validation scheduling and assignment features', async ({ page }) => {
    try {
      // Step 1: Launch the NFC QMS application
      await loginPage.goto();
      await expect(page).toHaveURL(TD.urlPatterns.login);

      // Step 2: Enter valid Principal username
      await loginPage.enterUsername(TD.users.principal.username);
      const usernameField = page.locator('input[name="username"]').first();
      await expect(usernameField).toHaveValue(TD.users.principal.username);

      // Step 3: Enter valid Principal password
      await loginPage.enterPassword(TD.users.principal.password);
      const passwordField = page.locator('input[type="password"]').first();
      await expect(passwordField).toHaveValue(TD.users.principal.password);

      // Step 4: Click on Login button
      await loginPage.clickLogin();
      const isDashboardLoaded = await dashboardPage.isDashboardLoaded();
      await expect(isDashboardLoaded).toBe(true);

      // Step 5: Attempt to navigate to the Internal Quality Validation module
      const isIQVMenuVisible = await dashboardPage.isInternalQualityValidationMenuVisible();
      
      if (!isIQVMenuVisible) {
        // Internal Quality Validation module is not visible in the menu
        await expect(isIQVMenuVisible).toBe(false);
      } else {
        // If visible, attempt to access and verify access is denied
        await dashboardPage.navigateToInternalQualityValidation();
        const isAccessDenied = await dashboardPage.isAccessDenied();
        await expect(isAccessDenied).toBe(true);
      }

      // Step 6: Verify that scheduling and assignment features are not accessible
      const isScheduleNewVisitVisible = await iqvPage.isScheduleNewVisitButtonVisible();
      await expect(isScheduleNewVisitVisible).toBe(false);

    } catch (error) {
      console.error('Test failed with error:', error);
      throw error;
    }
  });
});
const { test, expect } = require('@playwright/test');
const NFCQMSLoginPage = require('../../pages/nfc-qms-login.page');
const NFCQMSDashboardPage = require('../../pages/nfc-qms-dashboard.page');
const NFCQMSIQVPage = require('../../pages/nfc-qms-iqv.page');
const TD = require('../../data/nfc-qms-test-data');

test.describe('QE-933 TS-007 TC-001: Advisory warning when EP validator is assigned to Commendation-level centre', () => {
  let loginPage;
  let dashboardPage;
  let iqvPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new NFCQMSLoginPage(page);
    dashboardPage = new NFCQMSDashboardPage(page);
    iqvPage = new NFCQMSIQVPage(page);
  });

  test('Advisory warning when EP validator is assigned to Commendation-level centre', async ({ page }) => {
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

      // Step 5: Click on 'Schedule New Visit' button
      await iqvPage.clickScheduleNewVisit();

      // Step 6: Select Preschool Centre with Commendation level
      await iqvPage.selectPreschoolCentre(TD.preschoolCentres.meadowKids);

      // Step 7: Enter Visit Date
      await iqvPage.enterVisitDate('2025-09-05');

      // Step 8: Fill other mandatory fields
      await iqvPage.enterVisitStartTime('09:00');
      await iqvPage.enterVisitEndTime('17:00');
      await iqvPage.selectVisitType(TD.visitTypes.certification);

      // Step 9: Select validator of EP (Educational Professional) type
      await iqvPage.selectValidator(TD.validators.jamesTan);

      // Step 10: Review the advisory warning displayed by the system
      const isAdvisoryVisible = await iqvPage.isAdvisoryMessageVisible();
      await expect(isAdvisoryVisible).toBe(true);
      const advisoryText = await iqvPage.getAdvisoryMessageText();
      await expect(advisoryText).toMatch(TD.messages.epAdvisory);

      // Step 11: Verify the advisory warning is visible and provides guidance
      await expect(advisoryText).toMatch(/EP validator/i);
      await expect(advisoryText).toMatch(/Commendation-level centre/i);

    } catch (error) {
      console.error('Test failed with error:', error);
      throw error;
    }
  });
});
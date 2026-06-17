const { test, expect } = require('@playwright/test');
const NFCQMSLoginPage = require('../../pages/nfc-qms-login.page');
const NFCQMSDashboardPage = require('../../pages/nfc-qms-dashboard.page');
const NFCQMSIQVPage = require('../../pages/nfc-qms-iqv.page');
const TD = require('../../data/nfc-qms-test-data');

test.describe('QE-933 TS-006 TC-001: Warning when assigning validator exceeding annual validation days limit', () => {
  let loginPage;
  let dashboardPage;
  let iqvPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new NFCQMSLoginPage(page);
    dashboardPage = new NFCQMSDashboardPage(page);
    iqvPage = new NFCQMSIQVPage(page);
  });

  test('Warning when assigning validator exceeding annual validation days limit', async ({ page }) => {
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

      // Step 6: Select Preschool Centre with Commendation level (2 days)
      await iqvPage.selectPreschoolCentre(TD.preschoolCentres.meadowKids);

      // Step 7: Enter Visit Date
      await iqvPage.enterVisitDate('2025-08-10');

      // Step 8: Fill other mandatory fields
      await iqvPage.enterVisitStartTime('09:00');
      await iqvPage.enterVisitEndTime('17:00');
      await iqvPage.selectVisitType(TD.visitTypes.certification);

      // Step 9: Select validator who already has 7 validation days assigned
      // Note: The test data should specify a validator with 7 existing days
      await iqvPage.selectValidator(TD.validators.priyaNair);

      // Step 10: Review the validation days calculation displayed by the system
      const workloadInfo = await iqvPage.getValidatorWorkloadInfo();
      await expect(workloadInfo).toMatch(/assigned days this year.*7/i);
      await expect(workloadInfo).toMatch(/annual days limit.*8/i);
      await expect(workloadInfo).toMatch(/remaining days.*1/i);

      // Step 11: Attempt to save the visit assignment
      await iqvPage.clickSave();

      // Step 12: Verify the warning is visible prior to save
      const isWarningVisible = await iqvPage.isWarningMessageVisible();
      await expect(isWarningVisible).toBe(true);
      const warningText = await iqvPage.getWarningMessageText();
      await expect(warningText).toMatch(TD.messages.daysLimitWarning);
      await expect(warningText).toMatch(/current days.*7/i);
      await expect(warningText).toMatch(/annual limit.*8/i);
      await expect(warningText).toMatch(/this visit.*2 days/i);
      await expect(warningText).toMatch(/total.*9 days/i);

    } catch (error) {
      console.error('Test failed with error:', error);
      throw error;
    }
  });
});
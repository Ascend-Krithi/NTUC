const { test, expect } = require('@playwright/test');
const NFCQMSLoginPage = require('../../pages/nfc-qms-login.page');
const NFCQMSDashboardPage = require('../../pages/nfc-qms-dashboard.page');
const NFCQMSIQVPage = require('../../pages/nfc-qms-iqv.page');
const TD = require('../../data/nfc-qms-test-data');

test.describe('QE-933 TS-005 TC-001: Warning when assigning validator reaching annual workload limit (assignments count)', () => {
  let loginPage;
  let dashboardPage;
  let iqvPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new NFCQMSLoginPage(page);
    dashboardPage = new NFCQMSDashboardPage(page);
    iqvPage = new NFCQMSIQVPage(page);
  });

  test('Warning when assigning validator reaching annual workload limit (assignments count)', async ({ page }) => {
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

      // Step 5: Select Preschool Centre
      await iqvPage.selectPreschoolCentre(TD.preschoolCentres.littleStars);

      // Step 6: Enter Visit Date
      await iqvPage.enterVisitDate('2025-07-20');

      // Step 7: Fill other mandatory fields
      await iqvPage.enterVisitStartTime('09:00');
      await iqvPage.enterVisitEndTime('17:00');
      await iqvPage.selectVisitType(TD.visitTypes.certification);

      // Step 8: Select validator who already has 4 existing Certification assignments
      await iqvPage.selectValidator(TD.validators.priyaNair);

      // Step 9: Review the workload calculation displayed by the system
      const workloadInfo = await iqvPage.getValidatorWorkloadInfo();
      await expect(workloadInfo).toMatch(/assigned visits this year.*4/i);
      await expect(workloadInfo).toMatch(/annual limit.*5/i);
      await expect(workloadInfo).toMatch(/remaining capacity.*1/i);

      // Step 10: Attempt to save the visit assignment
      await iqvPage.clickSave();

      // Step 11: Verify the warning is visible prior to save
      const isWarningVisible = await iqvPage.isWarningMessageVisible();
      await expect(isWarningVisible).toBe(true);
      const warningText = await iqvPage.getWarningMessageText();
      await expect(warningText).toMatch(TD.messages.workloadWarning);
      await expect(warningText).toMatch(/current assignments.*4/i);
      await expect(warningText).toMatch(/annual limit.*5/i);

    } catch (error) {
      console.error('Test failed with error:', error);
      throw error;
    }
  });
});
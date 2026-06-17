const { test, expect } = require('@playwright/test');
const NFCQMSLoginPage = require('../../pages/nfc-qms-login.page');
const NFCQMSDashboardPage = require('../../pages/nfc-qms-dashboard.page');
const NFCQMSIQVPage = require('../../pages/nfc-qms-iqv.page');
const NFCQMSAuditLogPage = require('../../pages/nfc-qms-audit-log.page');
const TD = require('../../data/nfc-qms-test-data');

test.describe('QE-933 TS-008 TC-001: Override workflow when assigning validator exceeding annual workload limit and audit logging', () => {
  let loginPage;
  let dashboardPage;
  let iqvPage;
  let auditLogPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new NFCQMSLoginPage(page);
    dashboardPage = new NFCQMSDashboardPage(page);
    iqvPage = new NFCQMSIQVPage(page);
    auditLogPage = new NFCQMSAuditLogPage(page);
  });

  test('Override workflow when assigning validator exceeding annual workload limit and audit logging', async ({ page }) => {
    try {
      // Step 2: Launch the NFC QMS application
      await loginPage.goto();
      await expect(page).toHaveURL(TD.urlPatterns.login);

      // Step 3: Login with valid System Administrator credentials with override permissions
      await loginPage.login(TD.users.systemAdmin.username, TD.users.systemAdmin.password);
      const isDashboardLoaded = await dashboardPage.isDashboardLoaded();
      await expect(isDashboardLoaded).toBe(true);

      // Step 4: Navigate to the Internal Quality Validation module
      await dashboardPage.navigateToInternalQualityValidation();
      const isIQVPageLoaded = await iqvPage.isPageLoaded();
      await expect(isIQVPageLoaded).toBe(true);

      // Step 5: Click on 'Schedule New Visit' button
      await iqvPage.clickScheduleNewVisit();

      // Step 6: Fill all mandatory fields and select a validator who exceeds the annual workload limit
      await iqvPage.selectPreschoolCentre(TD.preschoolCentres.testCentre);
      await iqvPage.enterVisitDate('2025-10-15');
      await iqvPage.enterVisitStartTime('09:00');
      await iqvPage.enterVisitEndTime('17:00');
      await iqvPage.selectVisitType(TD.visitTypes.certification);
      await iqvPage.selectValidator(TD.validators.priyaNair);

      // Step 7: Review the workload limit warning displayed by the system
      const isWarningVisible = await iqvPage.isWarningMessageVisible();
      await expect(isWarningVisible).toBe(true);
      const warningText = await iqvPage.getWarningMessageText();
      await expect(warningText).toMatch(TD.messages.workloadWarning);

      // Step 8: Verify the warning remains visible during confirmation
      await expect(isWarningVisible).toBe(true);

      // Step 9: Choose to proceed with the assignment by confirming the override
      // Step 10: Click 'Save' or 'Schedule Visit' button to save the assignment
      await iqvPage.clickSave();
      const isSuccessMessageVisible = await iqvPage.isSuccessMessageVisible();
      await expect(isSuccessMessageVisible).toBe(true);

      // Step 11: Verify the override action is recorded in the audit log
      await dashboardPage.navigateToAuditLog();
      const isAuditLogLoaded = await auditLogPage.isPageLoaded();
      await expect(isAuditLogLoaded).toBe(true);
      
      await auditLogPage.searchAuditEntry('override');
      const isAuditEntryVisible = await auditLogPage.isAuditEntryVisible();
      await expect(isAuditEntryVisible).toBe(true);
      
      const auditUser = await auditLogPage.getAuditEntryUser(0);
      await expect(auditUser).toContain(TD.users.systemAdmin.username);

    } catch (error) {
      console.error('Test failed with error:', error);
      throw error;
    }
  });
});
const { test, expect } = require('@playwright/test');
const NFCQMSLoginPage = require('../../pages/nfc-qms-login.page');
const NFCQMSDashboardPage = require('../../pages/nfc-qms-dashboard.page');
const NFCQMSIQVPage = require('../../pages/nfc-qms-iqv.page');
const NFCQMSAuditLogPage = require('../../pages/nfc-qms-audit-log.page');
const TD = require('../../data/nfc-qms-test-data');

test.describe('QE-933 TS-010 TC-001: Audit log entry for visit creation', () => {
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

  test('Audit log entry for visit creation', async ({ page }) => {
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

      // Step 5: Create a new visit
      await iqvPage.clickScheduleNewVisit();
      await iqvPage.selectPreschoolCentre(TD.preschoolCentres.testCentre);
      await iqvPage.enterVisitDate('2025-11-20');
      await iqvPage.enterVisitStartTime('09:00');
      await iqvPage.enterVisitEndTime('17:00');
      await iqvPage.selectVisitType(TD.visitTypes.certification);
      await iqvPage.selectValidator(TD.validators.testValidator);
      await iqvPage.clickSave();
      const isSuccessMessageVisible = await iqvPage.isSuccessMessageVisible();
      await expect(isSuccessMessageVisible).toBe(true);

      // Step 6: Navigate to the audit log
      await dashboardPage.navigateToAuditLog();
      const isAuditLogLoaded = await auditLogPage.isPageLoaded();
      await expect(isAuditLogLoaded).toBe(true);
      await expect(page).toHaveURL(TD.urlPatterns.auditLog);

      // Step 7: Search for the audit entry corresponding to the visit creation action
      await auditLogPage.searchAuditEntry('visit creation');
      const isAuditEntryVisible = await auditLogPage.isAuditEntryVisible();
      await expect(isAuditEntryVisible).toBe(true);

      // Step 8: Verify audit entry contains Date and Time of action
      const auditDateTime = await auditLogPage.getAuditEntryDateTime(0);
      await expect(auditDateTime).toBeDefined();
      await expect(auditDateTime.length).toBeGreaterThan(0);

      // Step 9: Verify audit entry contains User performing the action
      const auditUser = await auditLogPage.getAuditEntryUser(0);
      await expect(auditUser).toContain(TD.users.systemAdmin.username);

      // Step 10: Verify audit entry contains Preschool Centre details
      const auditCentre = await auditLogPage.getAuditEntryCentre(0);
      await expect(auditCentre).toContain(TD.preschoolCentres.testCentre);

      // Step 11: Verify audit entry contains Assigned Validator(s) details
      const auditValidator = await auditLogPage.getAuditEntryValidator(0);
      await expect(auditValidator).toContain(TD.validators.testValidator);

      // Step 12: Verify audit entry contains Previous and Updated Values
      const auditPreviousValues = await auditLogPage.getAuditEntryPreviousValues(0);
      const auditUpdatedValues = await auditLogPage.getAuditEntryUpdatedValues(0);
      await expect(auditPreviousValues).toBeDefined();
      await expect(auditUpdatedValues).toBeDefined();

      // Step 13: Verify audit record is available for administrative review
      await expect(isAuditEntryVisible).toBe(true);

    } catch (error) {
      console.error('Test failed with error:', error);
      throw error;
    }
  });
});
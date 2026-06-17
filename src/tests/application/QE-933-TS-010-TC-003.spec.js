const { test, expect } = require('@playwright/test');
const NFCQMSLoginPage = require('../../pages/nfc-qms-login.page');
const NFCQMSDashboardPage = require('../../pages/nfc-qms-dashboard.page');
const NFCQMSIQVPage = require('../../pages/nfc-qms-iqv.page');
const NFCQMSAuditLogPage = require('../../pages/nfc-qms-audit-log.page');
const TD = require('../../data/nfc-qms-test-data');

test.describe('QE-933 TS-010 TC-003: Audit log entry for visit cancellation', () => {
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

  test('Audit log entry for visit cancellation', async ({ page }) => {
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

      // Step 5: Select an existing scheduled visit
      await iqvPage.selectVisitByIndex(0);
      const initialStatus = await iqvPage.getVisitStatus();
      await expect(initialStatus).toContain(TD.visitStatus.scheduled);

      // Step 6: Click 'Cancel Visit' button
      await iqvPage.clickCancelVisit();

      // Step 7: Confirm the cancellation
      await iqvPage.confirmCancellation();
      const isSuccessMessageVisible = await iqvPage.isSuccessMessageVisible();
      await expect(isSuccessMessageVisible).toBe(true);

      const updatedStatus = await iqvPage.getVisitStatus();
      await expect(updatedStatus).toContain(TD.visitStatus.cancelled);

      // Step 8: Navigate to the audit log section
      await dashboardPage.navigateToAuditLog();
      const isAuditLogLoaded = await auditLogPage.isPageLoaded();
      await expect(isAuditLogLoaded).toBe(true);

      // Step 9: Search for the audit entry corresponding to the visit cancellation action
      await auditLogPage.searchAuditEntry('visit cancellation');
      const isAuditEntryVisible = await auditLogPage.isAuditEntryVisible();
      await expect(isAuditEntryVisible).toBe(true);

      const auditUser = await auditLogPage.getAuditEntryUser(0);
      await expect(auditUser).toContain(TD.users.systemAdmin.username);

      const auditCentre = await auditLogPage.getAuditEntryCentre(0);
      await expect(auditCentre).toContain(TD.preschoolCentres.testCentre);

      const auditValidator = await auditLogPage.getAuditEntryValidator(0);
      await expect(auditValidator).toContain(TD.validators.testValidator);

      const auditPreviousValues = await auditLogPage.getAuditEntryPreviousValues(0);
      await expect(auditPreviousValues).toMatch(/status.*scheduled/i);

      const auditUpdatedValues = await auditLogPage.getAuditEntryUpdatedValues(0);
      await expect(auditUpdatedValues).toMatch(/status.*cancelled/i);

      // Step 10: Verify audit record is available for administrative review
      await expect(isAuditEntryVisible).toBe(true);

    } catch (error) {
      console.error('Test failed with error:', error);
      throw error;
    }
  });
});
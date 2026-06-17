const { test, expect } = require('@playwright/test');
const NFCQMSLoginPage = require('../../pages/nfc-qms-login.page');
const NFCQMSDashboardPage = require('../../pages/nfc-qms-dashboard.page');
const NFCQMSIQVPage = require('../../pages/nfc-qms-iqv.page');
const NFCQMSAuditLogPage = require('../../pages/nfc-qms-audit-log.page');
const TD = require('../../data/nfc-qms-test-data');

test.describe('QE-933 TS-010 TC-002: Audit log entry for visit modification', () => {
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

  test('Audit log entry for visit modification', async ({ page }) => {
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

      // Step 6: Click 'Edit' button to modify the visit
      await iqvPage.clickEdit();

      // Step 7: Modify visit details
      await iqvPage.selectPreschoolCentre(TD.preschoolCentres.newCentre);
      await iqvPage.selectValidator(TD.validators.newValidator);
      await iqvPage.enterVisitDate('2025-12-15');

      // Step 8: Save the modifications
      await iqvPage.clickSave();
      const isSuccessMessageVisible = await iqvPage.isSuccessMessageVisible();
      await expect(isSuccessMessageVisible).toBe(true);

      // Step 9: Navigate to the audit log section
      await dashboardPage.navigateToAuditLog();
      const isAuditLogLoaded = await auditLogPage.isPageLoaded();
      await expect(isAuditLogLoaded).toBe(true);

      // Step 10: Search for the audit entry corresponding to the visit modification action
      await auditLogPage.searchAuditEntry('visit modification');
      const isAuditEntryVisible = await auditLogPage.isAuditEntryVisible();
      await expect(isAuditEntryVisible).toBe(true);

      const auditUser = await auditLogPage.getAuditEntryUser(0);
      await expect(auditUser).toContain(TD.users.systemAdmin.username);

      const auditCentre = await auditLogPage.getAuditEntryCentre(0);
      await expect(auditCentre).toContain(TD.preschoolCentres.newCentre);

      const auditValidator = await auditLogPage.getAuditEntryValidator(0);
      await expect(auditValidator).toContain(TD.validators.newValidator);

      const auditPreviousValues = await auditLogPage.getAuditEntryPreviousValues(0);
      await expect(auditPreviousValues).toBeDefined();

      const auditUpdatedValues = await auditLogPage.getAuditEntryUpdatedValues(0);
      await expect(auditUpdatedValues).toContain('2025-12-15');

      // Step 11: Verify audit record is available for administrative review
      await expect(isAuditEntryVisible).toBe(true);

    } catch (error) {
      console.error('Test failed with error:', error);
      throw error;
    }
  });
});
const loc = require('./locators/nfc-qms-audit-log.locators');
const TD = require('../data/nfc-qms-test-data');

class NFCQMSAuditLogPage {
  constructor(page) {
    this.page = page;
  }

  async isPageLoaded() {
    try {
      await loc.pageTitle(this.page).waitFor({ state: 'visible', timeout: 30000 });
      return true;
    } catch {
      return false;
    }
  }

  async searchAuditEntry(searchTerm) {
    await loc.searchField(this.page).waitFor({ state: 'visible', timeout: 30000 });
    await loc.searchField(this.page).fill(searchTerm);
    await this.page.keyboard.press('Enter');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async isAuditEntryVisible() {
    try {
      await loc.auditLogRow(this.page).first().waitFor({ state: 'visible', timeout: 10000 });
      return true;
    } catch {
      return false;
    }
  }

  async getAuditEntryDateTime(index = 0) {
    const row = loc.auditLogRow(this.page).nth(index);
    await row.waitFor({ state: 'visible', timeout: 10000 });
    const dateTime = row.locator('[data-testid="audit-datetime"]').or(loc.auditDateTime(this.page)).first();
    return await dateTime.textContent();
  }

  async getAuditEntryUser(index = 0) {
    const row = loc.auditLogRow(this.page).nth(index);
    await row.waitFor({ state: 'visible', timeout: 10000 });
    const user = row.locator('[data-testid="audit-user"]').or(loc.auditUser(this.page)).first();
    return await user.textContent();
  }

  async getAuditEntryCentre(index = 0) {
    const row = loc.auditLogRow(this.page).nth(index);
    await row.waitFor({ state: 'visible', timeout: 10000 });
    const centre = row.locator('[data-testid="audit-centre"]').or(loc.auditCentre(this.page)).first();
    return await centre.textContent();
  }

  async getAuditEntryValidator(index = 0) {
    const row = loc.auditLogRow(this.page).nth(index);
    await row.waitFor({ state: 'visible', timeout: 10000 });
    const validator = row.locator('[data-testid="audit-validator"]').or(loc.auditValidator(this.page)).first();
    return await validator.textContent();
  }

  async getAuditEntryPreviousValues(index = 0) {
    const row = loc.auditLogRow(this.page).nth(index);
    await row.waitFor({ state: 'visible', timeout: 10000 });
    const prevValues = row.locator('[data-testid="audit-previous-values"]').or(loc.auditPreviousValues(this.page)).first();
    return await prevValues.textContent();
  }

  async getAuditEntryUpdatedValues(index = 0) {
    const row = loc.auditLogRow(this.page).nth(index);
    await row.waitFor({ state: 'visible', timeout: 10000 });
    const updatedValues = row.locator('[data-testid="audit-updated-values"]').or(loc.auditUpdatedValues(this.page)).first();
    return await updatedValues.textContent();
  }
}

module.exports = NFCQMSAuditLogPage;
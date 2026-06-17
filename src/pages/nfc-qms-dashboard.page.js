const loc = require('./locators/nfc-qms-dashboard.locators');
const TD = require('../data/nfc-qms-test-data');

class NFCQMSDashboardPage {
  constructor(page) {
    this.page = page;
  }

  async isDashboardLoaded() {
    try {
      await loc.dashboardTitle(this.page).waitFor({ state: 'visible', timeout: 30000 });
      return true;
    } catch {
      return false;
    }
  }

  async navigateToInternalQualityValidation() {
    await loc.internalQualityValidationMenu(this.page).waitFor({ state: 'visible', timeout: 30000 });
    await loc.internalQualityValidationMenu(this.page).click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async navigateToAuditLog() {
    await loc.auditLogMenu(this.page).waitFor({ state: 'visible', timeout: 30000 });
    await loc.auditLogMenu(this.page).click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async isInternalQualityValidationMenuVisible() {
    try {
      await loc.internalQualityValidationMenu(this.page).waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  async isAccessDenied() {
    try {
      await loc.accessDeniedMessage(this.page).waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }
}

module.exports = NFCQMSDashboardPage;
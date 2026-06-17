const loc = require('./locators/nfc-qms-login.locators');
const TD = require('../data/nfc-qms-test-data');

class NFCQMSLoginPage {
  constructor(page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(TD.urls.qmsLogin, { waitUntil: 'domcontentloaded', timeout: 60000 });
  }

  async login(username, password) {
    await loc.usernameField(this.page).fill(username);
    await loc.passwordField(this.page).fill(password);
    await loc.loginButton(this.page).click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async isDashboardVisible() {
    return await loc.dashboard(this.page).isVisible();
  }

  async isMainMenuVisible() {
    return await loc.mainMenu(this.page).isVisible();
  }
}

module.exports = NFCQMSLoginPage;
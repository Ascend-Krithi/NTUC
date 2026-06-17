const loc = require('./locators/nfc-qms-login.locators');
const TD = require('../data/nfc-qms-test-data');

class NFCQMSLoginPage {
  constructor(page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(TD.urls.login, { waitUntil: 'domcontentloaded', timeout: 60000 });
  }

  async enterUsername(username) {
    await loc.usernameField(this.page).waitFor({ state: 'visible', timeout: 30000 });
    await loc.usernameField(this.page).fill(username);
  }

  async enterPassword(password) {
    await loc.passwordField(this.page).waitFor({ state: 'visible', timeout: 30000 });
    await loc.passwordField(this.page).fill(password);
  }

  async clickLogin() {
    await loc.loginButton(this.page).waitFor({ state: 'visible', timeout: 30000 });
    await loc.loginButton(this.page).click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async login(username, password) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  async isErrorMessageVisible() {
    try {
      await loc.errorMessage(this.page).waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }
}

module.exports = NFCQMSLoginPage;
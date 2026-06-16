const loc = require('./locators/portal-login.locators');
const logger = require('../utils/logger');

class PortalLoginPage {
  constructor(page) {
    this.page = page;
  }

  async goto(url) {
    try {
      logger.info(`Navigating to portal login page: ${url}`);
      await this.page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
      await loc.loginPage(this.page).waitFor({ state: 'visible', timeout: 30000 });
      logger.info('Portal login page loaded successfully');
      return true;
    } catch (error) {
      logger.error(`Failed to load portal login page: ${error.message}`);
      throw error;
    }
  }

  async login(username, password) {
    try {
      logger.info(`Attempting to login with username: ${username}`);
      await loc.usernameInput(this.page).waitFor({ state: 'visible', timeout: 10000 });
      await loc.usernameInput(this.page).fill(username);
      logger.info('Username entered');
      
      await loc.passwordInput(this.page).fill(password);
      logger.info('Password entered');
      
      await loc.loginButton(this.page).click();
      logger.info('Login button clicked');
      
      await this.page.waitForLoadState('networkidle', { timeout: 30000 });
      logger.info('Login completed successfully');
      return true;
    } catch (error) {
      logger.error(`Login failed: ${error.message}`);
      throw error;
    }
  }

  async isLoginPageVisible() {
    try {
      const isVisible = await loc.loginPage(this.page).isVisible();
      logger.info(`Login page visibility: ${isVisible}`);
      return isVisible;
    } catch (error) {
      logger.error(`Failed to check login page visibility: ${error.message}`);
      return false;
    }
  }
}

module.exports = PortalLoginPage;
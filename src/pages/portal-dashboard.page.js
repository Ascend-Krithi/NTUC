const loc = require('./locators/portal-dashboard.locators');
const logger = require('../utils/logger');

class PortalDashboardPage {
  constructor(page) {
    this.page = page;
  }

  async isDashboardVisible() {
    try {
      await loc.dashboard(this.page).waitFor({ state: 'visible', timeout: 30000 });
      const isVisible = await loc.dashboard(this.page).isVisible();
      logger.info(`Dashboard visibility: ${isVisible}`);
      return isVisible;
    } catch (error) {
      logger.error(`Failed to check dashboard visibility: ${error.message}`);
      return false;
    }
  }

  async navigateToClassList() {
    try {
      logger.info('Navigating to Class List section');
      await loc.classListLink(this.page).waitFor({ state: 'visible', timeout: 10000 });
      await loc.classListLink(this.page).click();
      await this.page.waitForLoadState('networkidle', { timeout: 30000 });
      logger.info('Navigated to Class List successfully');
      return true;
    } catch (error) {
      logger.error(`Failed to navigate to Class List: ${error.message}`);
      throw error;
    }
  }

  async getWelcomeMessage() {
    try {
      const message = await loc.welcomeMessage(this.page).textContent();
      logger.info(`Welcome message: ${message}`);
      return message;
    } catch (error) {
      logger.error(`Failed to get welcome message: ${error.message}`);
      return null;
    }
  }
}

module.exports = PortalDashboardPage;
const loc = require('./locators/portal-classlist.locators');
const logger = require('../utils/logger');

class PortalClassListPage {
  constructor(page) {
    this.page = page;
  }

  async isClassListVisible() {
    try {
      await loc.classList(this.page).waitFor({ state: 'visible', timeout: 30000 });
      const isVisible = await loc.classList(this.page).isVisible();
      logger.info(`Class list visibility: ${isVisible}`);
      return isVisible;
    } catch (error) {
      logger.error(`Failed to check class list visibility: ${error.message}`);
      return false;
    }
  }

  async selectChild(childName) {
    try {
      logger.info(`Selecting child: ${childName}`);
      await loc.childItem(this.page, childName).waitFor({ state: 'visible', timeout: 10000 });
      await loc.childItem(this.page, childName).click();
      await loc.attendanceOptions(this.page).waitFor({ state: 'visible', timeout: 10000 });
      logger.info(`Child ${childName} selected successfully`);
      return true;
    } catch (error) {
      logger.error(`Failed to select child ${childName}: ${error.message}`);
      throw error;
    }
  }

  async markAttendanceAsPresent() {
    try {
      logger.info('Marking attendance as Present');
      await loc.presentButton(this.page).waitFor({ state: 'visible', timeout: 10000 });
      await loc.presentButton(this.page).click();
      await this.page.waitForLoadState('networkidle', { timeout: 15000 });
      logger.info('Attendance marked as Present successfully');
      return true;
    } catch (error) {
      logger.error(`Failed to mark attendance as Present: ${error.message}`);
      throw error;
    }
  }

  async markAttendanceAsAbsent() {
    try {
      logger.info('Marking attendance as Absent');
      await loc.absentButton(this.page).waitFor({ state: 'visible', timeout: 10000 });
      await loc.absentButton(this.page).click();
      await this.page.waitForLoadState('networkidle', { timeout: 15000 });
      logger.info('Attendance marked as Absent successfully');
      return true;
    } catch (error) {
      logger.error(`Failed to mark attendance as Absent: ${error.message}`);
      throw error;
    }
  }

  async isPresentStatusVisible(childName) {
    try {
      await this.page.waitForTimeout(2000);
      const isVisible = await loc.presentIndicator(this.page, childName).isVisible();
      logger.info(`Present status indicator for ${childName}: ${isVisible}`);
      return isVisible;
    } catch (error) {
      logger.error(`Failed to check present status for ${childName}: ${error.message}`);
      return false;
    }
  }

  async isAbsentStatusVisible(childName) {
    try {
      await this.page.waitForTimeout(2000);
      const isVisible = await loc.absentIndicator(this.page, childName).isVisible();
      logger.info(`Absent status indicator for ${childName}: ${isVisible}`);
      return isVisible;
    } catch (error) {
      logger.error(`Failed to check absent status for ${childName}: ${error.message}`);
      return false;
    }
  }

  async getValidationError() {
    try {
      await loc.validationError(this.page).waitFor({ state: 'visible', timeout: 5000 });
      const errorText = await loc.validationError(this.page).textContent();
      logger.info(`Validation error: ${errorText}`);
      return errorText;
    } catch (error) {
      logger.error(`Failed to get validation error: ${error.message}`);
      return null;
    }
  }

  async getWarningMessage() {
    try {
      await loc.warningMessage(this.page).waitFor({ state: 'visible', timeout: 5000 });
      const warningText = await loc.warningMessage(this.page).textContent();
      logger.info(`Warning message: ${warningText}`);
      return warningText;
    } catch (error) {
      logger.error(`Failed to get warning message: ${error.message}`);
      return null;
    }
  }

  async attemptMarkAttendanceWithoutSelection() {
    try {
      logger.info('Attempting to mark attendance without child selection');
      const presentVisible = await loc.presentButton(this.page).isVisible();
      if (presentVisible) {
        await loc.presentButton(this.page).click();
      }
      return true;
    } catch (error) {
      logger.error(`Failed to attempt marking attendance: ${error.message}`);
      return false;
    }
  }

  async navigateToAttendanceHistory(childName) {
    try {
      logger.info(`Navigating to attendance history for ${childName}`);
      await loc.attendanceHistoryLink(this.page).waitFor({ state: 'visible', timeout: 10000 });
      await loc.attendanceHistoryLink(this.page).click();
      await loc.attendanceHistory(this.page).waitFor({ state: 'visible', timeout: 10000 });
      logger.info('Navigated to attendance history successfully');
      return true;
    } catch (error) {
      logger.error(`Failed to navigate to attendance history: ${error.message}`);
      throw error;
    }
  }

  async getAttendanceStatusForDate(date) {
    try {
      await loc.historyRow(this.page, date).waitFor({ state: 'visible', timeout: 10000 });
      const status = await loc.historyStatus(this.page, date).textContent();
      logger.info(`Attendance status for ${date}: ${status}`);
      return status.trim();
    } catch (error) {
      logger.error(`Failed to get attendance status for ${date}: ${error.message}`);
      return null;
    }
  }

  async updateAttendanceStatus(status) {
    try {
      logger.info(`Updating attendance status to: ${status}`);
      if (status === 'Present') {
        await this.markAttendanceAsPresent();
      } else if (status === 'Absent') {
        await this.markAttendanceAsAbsent();
      }
      return true;
    } catch (error) {
      logger.error(`Failed to update attendance status: ${error.message}`);
      throw error;
    }
  }
}

module.exports = PortalClassListPage;
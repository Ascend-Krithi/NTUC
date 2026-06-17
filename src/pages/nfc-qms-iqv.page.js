const loc = require('./locators/nfc-qms-iqv.locators');
const TD = require('../data/nfc-qms-test-data');

class NFCQMSIQVPage {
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

  async isScheduleNewVisitButtonVisible() {
    try {
      await loc.scheduleNewVisitButton(this.page).waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  async isViewVisitsButtonVisible() {
    try {
      await loc.viewVisitsButton(this.page).waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  async isManageVisitsButtonVisible() {
    try {
      await loc.manageVisitsButton(this.page).waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  async clickScheduleNewVisit() {
    await loc.scheduleNewVisitButton(this.page).waitFor({ state: 'visible', timeout: 30000 });
    await loc.scheduleNewVisitButton(this.page).click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async selectPreschoolCentre(centreName) {
    await loc.preschoolCentreField(this.page).waitFor({ state: 'visible', timeout: 30000 });
    await loc.preschoolCentreField(this.page).click();
    await this.page.waitForTimeout(500);
    const option = this.page.getByText(centreName, { exact: true }).first();
    await option.waitFor({ state: 'visible', timeout: 10000 });
    await option.click();
  }

  async enterVisitDate(date) {
    await loc.visitDateField(this.page).waitFor({ state: 'visible', timeout: 30000 });
    await loc.visitDateField(this.page).fill(date);
  }

  async enterVisitStartTime(time) {
    await loc.visitStartTimeField(this.page).waitFor({ state: 'visible', timeout: 30000 });
    await loc.visitStartTimeField(this.page).fill(time);
  }

  async enterVisitEndTime(time) {
    await loc.visitEndTimeField(this.page).waitFor({ state: 'visible', timeout: 30000 });
    await loc.visitEndTimeField(this.page).fill(time);
  }

  async selectVisitType(visitType) {
    await loc.visitTypeField(this.page).waitFor({ state: 'visible', timeout: 30000 });
    await loc.visitTypeField(this.page).selectOption({ label: visitType });
  }

  async selectValidator(validatorName) {
    await loc.assignedValidatorField(this.page).waitFor({ state: 'visible', timeout: 30000 });
    await loc.assignedValidatorField(this.page).click();
    await this.page.waitForTimeout(500);
    const option = this.page.getByText(validatorName, { exact: true }).first();
    await option.waitFor({ state: 'visible', timeout: 10000 });
    await option.click();
  }

  async enterComments(comments) {
    await loc.commentsField(this.page).waitFor({ state: 'visible', timeout: 30000 });
    await loc.commentsField(this.page).fill(comments);
  }

  async clickSave() {
    await loc.saveButton(this.page).waitFor({ state: 'visible', timeout: 30000 });
    await loc.saveButton(this.page).click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async isSuccessMessageVisible() {
    try {
      await loc.successMessage(this.page).waitFor({ state: 'visible', timeout: 10000 });
      return true;
    } catch {
      return false;
    }
  }

  async getSuccessMessageText() {
    await loc.successMessage(this.page).waitFor({ state: 'visible', timeout: 10000 });
    return await loc.successMessage(this.page).textContent();
  }

  async isValidationErrorVisible() {
    try {
      await loc.validationError(this.page).first().waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  async getValidationErrorText() {
    await loc.validationError(this.page).first().waitFor({ state: 'visible', timeout: 5000 });
    return await loc.validationError(this.page).first().textContent();
  }

  async isWarningMessageVisible() {
    try {
      await loc.warningMessage(this.page).waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  async getWarningMessageText() {
    await loc.warningMessage(this.page).waitFor({ state: 'visible', timeout: 5000 });
    return await loc.warningMessage(this.page).textContent();
  }

  async isAdvisoryMessageVisible() {
    try {
      await loc.advisoryMessage(this.page).waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  async getAdvisoryMessageText() {
    await loc.advisoryMessage(this.page).waitFor({ state: 'visible', timeout: 5000 });
    return await loc.advisoryMessage(this.page).textContent();
  }

  async getValidatorWorkloadInfo() {
    await loc.validatorWorkloadInfo(this.page).waitFor({ state: 'visible', timeout: 5000 });
    return await loc.validatorWorkloadInfo(this.page).textContent();
  }

  async selectVisitByIndex(index) {
    const visits = loc.visitRow(this.page);
    await visits.nth(index).waitFor({ state: 'visible', timeout: 10000 });
    await visits.nth(index).click();
  }

  async clickCancelVisit() {
    await loc.cancelVisitButton(this.page).waitFor({ state: 'visible', timeout: 30000 });
    await loc.cancelVisitButton(this.page).click();
  }

  async confirmCancellation() {
    await loc.confirmCancelButton(this.page).waitFor({ state: 'visible', timeout: 10000 });
    await loc.confirmCancelButton(this.page).click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async clickEdit() {
    await loc.editButton(this.page).waitFor({ state: 'visible', timeout: 30000 });
    await loc.editButton(this.page).click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async getVisitStatus() {
    await loc.visitStatusBadge(this.page).waitFor({ state: 'visible', timeout: 10000 });
    return await loc.visitStatusBadge(this.page).textContent();
  }
}

module.exports = NFCQMSIQVPage;
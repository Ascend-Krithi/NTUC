const loc = require('./locators/nfc-qms-internal-quality-validation.locators');
const TD = require('../data/nfc-qms-test-data');

class NFCQMSInternalQualityValidationPage {
  constructor(page) {
    this.page = page;
  }

  async navigateToInternalQualityValidation() {
    await loc.internalQualityValidationMenu(this.page).click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async clickScheduleNewVisit() {
    await loc.scheduleNewVisitButton(this.page).click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async isScheduleNewVisitButtonVisible() {
    return await loc.scheduleNewVisitButton(this.page).isVisible();
  }

  async isScheduleNewVisitButtonEnabled() {
    return await loc.scheduleNewVisitButton(this.page).isEnabled();
  }

  async isVisitSchedulingFormVisible() {
    return await loc.visitSchedulingForm(this.page).isVisible();
  }

  async isPreschoolCentreFieldVisible() {
    return await loc.preschoolCentreField(this.page).isVisible();
  }

  async isPreschoolCentreFieldMandatory() {
    const mandatoryIndicator = await loc.preschoolCentreMandatory(this.page).isVisible();
    const labelText = await loc.preschoolCentreLabel(this.page).textContent();
    return mandatoryIndicator || labelText.includes('*') || labelText.includes('Required');
  }

  async isVisitDateFieldVisible() {
    return await loc.visitDateField(this.page).isVisible();
  }

  async isVisitDateFieldMandatory() {
    const mandatoryIndicator = await loc.visitDateMandatory(this.page).isVisible();
    const labelText = await loc.visitDateLabel(this.page).textContent();
    return mandatoryIndicator || labelText.includes('*') || labelText.includes('Required');
  }

  async isVisitStartTimeFieldVisible() {
    return await loc.visitStartTimeField(this.page).isVisible();
  }

  async isVisitEndTimeFieldVisible() {
    return await loc.visitEndTimeField(this.page).isVisible();
  }

  async isVisitTypeFieldVisible() {
    return await loc.visitTypeField(this.page).isVisible();
  }

  async isVisitTypeFieldMandatory() {
    const mandatoryIndicator = await loc.visitTypeMandatory(this.page).isVisible();
    const labelText = await loc.visitTypeLabel(this.page).textContent();
    return mandatoryIndicator || labelText.includes('*') || labelText.includes('Required');
  }

  async isAssignedValidatorFieldVisible() {
    return await loc.assignedValidatorField(this.page).isVisible();
  }

  async isAssignedValidatorFieldMandatory() {
    const mandatoryIndicator = await loc.assignedValidatorMandatory(this.page).isVisible();
    const labelText = await loc.assignedValidatorLabel(this.page).textContent();
    return mandatoryIndicator || labelText.includes('*') || labelText.includes('Required');
  }

  async isCommentsNotesFieldVisible() {
    return await loc.commentsNotesField(this.page).isVisible();
  }

  async isCommentsNotesFieldOptional() {
    const labelText = await loc.commentsNotesLabel(this.page).textContent();
    return !labelText.includes('*') && !labelText.includes('Required');
  }

  async clickPreschoolCentreField() {
    await loc.preschoolCentreField(this.page).click();
  }

  async isPreschoolCentreSearchInterfaceVisible() {
    return await loc.preschoolCentreSearchInterface(this.page).isVisible();
  }

  async isPreschoolCentreListVisible() {
    return await loc.preschoolCentreList(this.page).isVisible();
  }

  async searchPreschoolCentre(searchTerm) {
    await loc.preschoolCentreSearchField(this.page).fill(searchTerm);
    await this.page.waitForTimeout(1000);
  }

  async selectPreschoolCentre(centreName) {
    await this.page.locator(`text=${centreName}`).first().click();
  }

  async getSelectedPreschoolCentre() {
    return await loc.preschoolCentreField(this.page).inputValue();
  }

  async enterVisitDate(date) {
    await loc.visitDateField(this.page).fill(date);
  }

  async enterVisitStartTime(time) {
    await loc.visitStartTimeField(this.page).fill(time);
  }

  async enterVisitEndTime(time) {
    await loc.visitEndTimeField(this.page).fill(time);
  }

  async selectVisitType(visitType) {
    await loc.visitTypeField(this.page).selectOption(visitType);
  }

  async clickOutsideVisitDateField() {
    await this.page.locator('body').click();
  }

  async getValidationErrorMessage() {
    return await loc.validationErrorMessage(this.page).textContent();
  }

  async isValidationErrorVisible() {
    return await loc.validationErrorMessage(this.page).isVisible();
  }

  async isSaveButtonDisabled() {
    return await loc.saveButton(this.page).isDisabled();
  }

  async selectValidator(validatorName) {
    await loc.assignedValidatorField(this.page).selectOption(validatorName);
  }

  async getValidatorWorkloadInfo() {
    const workloadText = await loc.validatorWorkloadInfo(this.page).textContent();
    return workloadText;
  }

  async getAssignedVisitsThisYear() {
    const text = await loc.assignedVisitsThisYear(this.page).textContent();
    const match = text.match(/\d+/);
    return match ? parseInt(match[0]) : null;
  }

  async getAnnualLimit() {
    const text = await loc.annualLimit(this.page).textContent();
    const match = text.match(/\d+/);
    return match ? parseInt(match[0]) : null;
  }

  async getRemainingCapacity() {
    const text = await loc.remainingCapacity(this.page).textContent();
    const match = text.match(/\d+/);
    return match ? parseInt(match[0]) : null;
  }

  async isWorkloadWarningVisible() {
    return await loc.workloadWarningMessage(this.page).isVisible();
  }

  async getWorkloadWarningMessage() {
    return await loc.workloadWarningMessage(this.page).textContent();
  }

  async clickOverrideButton() {
    await loc.overrideButton(this.page).click();
  }

  async clickSaveButton() {
    await loc.saveButton(this.page).click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async getSuccessMessage() {
    return await loc.successMessage(this.page).textContent();
  }

  async isSuccessMessageVisible() {
    return await loc.successMessage(this.page).isVisible();
  }

  async getVisitStatus() {
    return await loc.visitStatus(this.page).textContent();
  }

  async navigateToAuditTrail() {
    await loc.auditTrailMenu(this.page).click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async searchAuditEntry(searchCriteria) {
    await this.page.locator('input[name="auditSearch"]').fill(searchCriteria);
    await this.page.waitForTimeout(1000);
  }

  async getAuditEntryDetails() {
    return await loc.auditEntry(this.page).textContent();
  }

  async selectVisitFromList(visitId) {
    await this.page.locator(`[data-visit-id="${visitId}"]`).click();
  }

  async clickCancelVisitButton() {
    await loc.cancelVisitButton(this.page).click();
  }

  async confirmCancellation() {
    await loc.confirmCancellationButton(this.page).click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async navigateToValidatorWorkload(validatorName) {
    await this.page.locator(`a:has-text("${validatorName}")`).click();
    await this.page.waitForLoadState('domcontentloaded');
  }
}

module.exports = NFCQMSInternalQualityValidationPage;
const loc = require('./locators/drt-create-core-ask.locators');
const TD = require('../data/drt-test-data');

class DrtCreateCoreAskPage {
  constructor(page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(TD.urls.createCoreAsk, { waitUntil: 'domcontentloaded', timeout: 60000 });
  }

  async gotoHome() {
    await this.page.goto(TD.urls.home, { waitUntil: 'domcontentloaded', timeout: 60000 });
  }

  async clickDppGroupDropdown() {
    await loc.dppGroupDropdown(this.page).click();
  }

  async getDppGroupOptions() {
    const options = await loc.dppGroupOptions(this.page).allTextContents();
    return options.filter(opt => opt.trim() !== '');
  }

  async getDppGroupOptionsCount() {
    return await loc.dppGroupOptions(this.page).count();
  }

  async selectDppGroupOption(optionText) {
    await loc.dppGroupDropdown(this.page).selectOption({ label: optionText });
  }

  async getSelectedDppGroupValue() {
    return await loc.dppGroupDropdown(this.page).inputValue();
  }

  async clickReasonForDppNeedDropdown() {
    await loc.reasonForDppNeedDropdown(this.page).click();
  }

  async getReasonForDppNeedOptions() {
    const options = await loc.reasonForDppNeedOptions(this.page).allTextContents();
    return options.filter(opt => opt.trim() !== '');
  }

  async getReasonForDppNeedOptionsCount() {
    return await loc.reasonForDppNeedOptions(this.page).count();
  }

  async selectReasonForDppNeedOption(optionText) {
    await loc.reasonForDppNeedDropdown(this.page).selectOption({ label: optionText });
  }

  async getSelectedReasonForDppNeedValue() {
    return await loc.reasonForDppNeedDropdown(this.page).inputValue();
  }

  async selectLevelNeededOption(optionText) {
    await loc.levelNeededDropdown(this.page).selectOption({ label: optionText });
  }

  async isRolePostingFieldVisible() {
    return await loc.rolePostingField(this.page).isVisible();
  }

  async clickRolePostingDropdown() {
    await loc.rolePostingDropdown(this.page).click();
  }

  async getRolePostingOptions() {
    const options = await loc.rolePostingOptions(this.page).allTextContents();
    return options.filter(opt => opt.trim() !== '');
  }

  async getRolePostingOptionsCount() {
    return await loc.rolePostingOptions(this.page).count();
  }

  async areFormFieldsVisible() {
    const count = await loc.formFields(this.page).count();
    return count > 0;
  }
}

module.exports = DrtCreateCoreAskPage;
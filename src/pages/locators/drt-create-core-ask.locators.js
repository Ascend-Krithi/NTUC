const locators = {
  dppGroupDropdown: (page) => page.locator('[data-testid="dpp-group-dropdown"], select[name="dppGroup"], #dppGroup, [aria-label*="DPP Group"]').first(),
  dppGroupOptions: (page) => page.locator('[data-testid="dpp-group-option"], select[name="dppGroup"] option, #dppGroup option, [role="option"]'),
  reasonForDppNeedDropdown: (page) => page.locator('[data-testid="reason-dpp-need-dropdown"], select[name="reasonForDppNeed"], #reasonForDppNeed, [aria-label*="Reason For DPP Need"]').first(),
  reasonForDppNeedOptions: (page) => page.locator('[data-testid="reason-dpp-need-option"], select[name="reasonForDppNeed"] option, #reasonForDppNeed option, [role="option"]'),
  levelNeededDropdown: (page) => page.locator('[data-testid="level-needed-dropdown"], select[name="levelNeeded"], #levelNeeded, [aria-label*="Level Needed"]').first(),
  levelNeededOptions: (page) => page.locator('[data-testid="level-needed-option"], select[name="levelNeeded"] option, #levelNeeded option, [role="option"]'),
  rolePostingField: (page) => page.locator('[data-testid="role-posting-field"], select[name="rolePosting"], #rolePosting, [aria-label*="Role Posting"]').first(),
  rolePostingDropdown: (page) => page.locator('[data-testid="role-posting-dropdown"], select[name="rolePosting"], #rolePosting, [aria-label*="Role Posting"]').first(),
  rolePostingOptions: (page) => page.locator('[data-testid="role-posting-option"], select[name="rolePosting"] option, #rolePosting option, [role="option"]'),
  formFields: (page) => page.locator('form input, form select, form textarea, [role="form"] input, [role="form"] select, [role="form"] textarea')
};

module.exports = locators;
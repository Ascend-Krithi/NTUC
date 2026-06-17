const locators = {
  pageTitle: (page) => page.locator('[data-testid="iqv-page-title"]').or(page.locator('h1')).first(),
  scheduleNewVisitButton: (page) => page.locator('[data-testid="schedule-new-visit-btn"]').or(page.getByRole('button', { name: /schedule new visit/i })).first(),
  viewVisitsButton: (page) => page.locator('[data-testid="view-visits-btn"]').or(page.getByRole('button', { name: /view visits/i })).first(),
  manageVisitsButton: (page) => page.locator('[data-testid="manage-visits-btn"]').or(page.getByRole('button', { name: /manage visits/i })).first(),
  preschoolCentreField: (page) => page.locator('[data-testid="preschool-centre-field"]').or(page.locator('input[name="preschoolCentre"]')).or(page.locator('select[name="preschoolCentre"]')).first(),
  preschoolCentreDropdown: (page) => page.locator('[data-testid="preschool-centre-dropdown"]').or(page.locator('[role="listbox"]')).first(),
  visitDateField: (page) => page.locator('[data-testid="visit-date-field"]').or(page.locator('input[name="visitDate"]')).or(page.locator('input[type="date"]')).first(),
  visitStartTimeField: (page) => page.locator('[data-testid="visit-start-time-field"]').or(page.locator('input[name="visitStartTime"]')).or(page.locator('input[type="time"][placeholder*="start" i]')).first(),
  visitEndTimeField: (page) => page.locator('[data-testid="visit-end-time-field"]').or(page.locator('input[name="visitEndTime"]')).or(page.locator('input[type="time"][placeholder*="end" i]')).first(),
  visitTypeField: (page) => page.locator('[data-testid="visit-type-field"]').or(page.locator('select[name="visitType"]')).first(),
  assignedValidatorField: (page) => page.locator('[data-testid="assigned-validator-field"]').or(page.locator('input[name="assignedValidator"]')).or(page.locator('select[name="assignedValidator"]')).first(),
  validatorDropdown: (page) => page.locator('[data-testid="validator-dropdown"]').or(page.locator('[role="listbox"]')).first(),
  commentsField: (page) => page.locator('[data-testid="comments-field"]').or(page.locator('textarea[name="comments"]')).or(page.locator('input[name="comments"]')).first(),
  saveButton: (page) => page.locator('[data-testid="save-visit-btn"]').or(page.getByRole('button', { name: /^save$/i })).or(page.getByRole('button', { name: /schedule visit/i })).first(),
  successMessage: (page) => page.locator('[data-testid="success-message"]').or(page.locator('.success-message')).or(page.getByText(/visit scheduled successfully/i)).first(),
  validationError: (page) => page.locator('[data-testid="validation-error"]').or(page.locator('.validation-error')).or(page.locator('.error-message')).or(page.locator('[role="alert"]')),
  warningMessage: (page) => page.locator('[data-testid="warning-message"]').or(page.locator('.warning-message')).or(page.locator('[role="alert"][class*="warning"]')).first(),
  advisoryMessage: (page) => page.locator('[data-testid="advisory-message"]').or(page.locator('.advisory-message')).or(page.getByText(/advisory/i)).first(),
  validatorWorkloadInfo: (page) => page.locator('[data-testid="validator-workload-info"]').or(page.locator('.workload-info')).first(),
  visitRow: (page) => page.locator('[data-testid="visit-row"]').or(page.locator('tr[data-visit-id]')).or(page.locator('tbody tr')),
  cancelVisitButton: (page) => page.locator('[data-testid="cancel-visit-btn"]').or(page.getByRole('button', { name: /cancel visit/i })).first(),
  confirmCancelButton: (page) => page.locator('[data-testid="confirm-cancel-btn"]').or(page.getByRole('button', { name: /confirm/i })).first(),
  editButton: (page) => page.locator('[data-testid="edit-visit-btn"]').or(page.getByRole('button', { name: /edit/i })).first(),
  visitStatusBadge: (page) => page.locator('[data-testid="visit-status"]').or(page.locator('.status-badge')).first()
};

module.exports = locators;
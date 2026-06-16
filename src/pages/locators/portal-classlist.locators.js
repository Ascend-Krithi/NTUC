const locators = {
  classList: (page) => page.locator('[data-testid="class-list"], .class-list, .children-list').first(),
  childItem: (page, childName) => page.locator(`[data-testid="child-${childName}"], .child-item:has-text("${childName}"), li:has-text("${childName}")`).first(),
  attendanceOptions: (page) => page.locator('[data-testid="attendance-options"], .attendance-options').first(),
  presentButton: (page) => page.locator('button:has-text("Present"), [data-testid="mark-present"], input[value="Present"]').first(),
  absentButton: (page) => page.locator('button:has-text("Absent"), [data-testid="mark-absent"], input[value="Absent"]').first(),
  statusIndicator: (page, childName) => page.locator(`[data-testid="status-${childName}"], .status-indicator:near(:text("${childName}")), .attendance-status:near(:text("${childName}"))`).first(),
  presentIndicator: (page, childName) => page.locator(`.present-status:near(:text("${childName}")), .status-present:near(:text("${childName}")), [data-status="present"]:near(:text("${childName}"))`).first(),
  absentIndicator: (page, childName) => page.locator(`.absent-status:near(:text("${childName}")), .status-absent:near(:text("${childName}")), [data-status="absent"]:near(:text("${childName}"))`).first(),
  validationError: (page) => page.locator('[role="alert"], .error-message, .validation-error').first(),
  successMessage: (page) => page.locator('[role="status"], .success-message, .alert-success').first(),
  warningMessage: (page) => page.locator('.warning-message, .alert-warning').first(),
  attendanceHistory: (page) => page.locator('[data-testid="attendance-history"], .attendance-history').first(),
  attendanceHistoryLink: (page) => page.locator('a:has-text("Attendance History"), [data-testid="history-link"]').first(),
  dateRangeFilter: (page) => page.locator('[data-testid="date-range"], .date-range-filter').first(),
  historyRow: (page, date) => page.locator(`[data-date="${date}"], tr:has-text("${date}")`).first(),
  historyStatus: (page, date) => page.locator(`[data-date="${date}"] .status, tr:has-text("${date}") .status`).first()
};

module.exports = locators;
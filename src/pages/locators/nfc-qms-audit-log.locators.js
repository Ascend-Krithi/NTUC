const locators = {
  pageTitle: (page) => page.locator('[data-testid="audit-log-title"]').or(page.locator('h1')).first(),
  searchField: (page) => page.locator('[data-testid="audit-search-field"]').or(page.locator('input[name="search"]')).or(page.locator('input[type="search"]')).first(),
  auditLogRow: (page) => page.locator('[data-testid="audit-log-row"]').or(page.locator('tr[data-audit-id]')).or(page.locator('tbody tr')),
  auditDateTime: (page) => page.locator('[data-testid="audit-datetime"]').or(page.locator('.audit-datetime')),
  auditUser: (page) => page.locator('[data-testid="audit-user"]').or(page.locator('.audit-user')),
  auditAction: (page) => page.locator('[data-testid="audit-action"]').or(page.locator('.audit-action')),
  auditCentre: (page) => page.locator('[data-testid="audit-centre"]').or(page.locator('.audit-centre')),
  auditValidator: (page) => page.locator('[data-testid="audit-validator"]').or(page.locator('.audit-validator')),
  auditPreviousValues: (page) => page.locator('[data-testid="audit-previous-values"]').or(page.locator('.audit-previous-values')),
  auditUpdatedValues: (page) => page.locator('[data-testid="audit-updated-values"]').or(page.locator('.audit-updated-values'))
};

module.exports = locators;
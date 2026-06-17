const locators = {
  dashboardTitle: (page) => page.locator('[data-testid="dashboard-title"]').or(page.locator('h1')).first(),
  internalQualityValidationMenu: (page) => page.locator('[data-testid="menu-internal-quality-validation"]').or(page.getByRole('link', { name: /internal quality validation/i })).or(page.getByText(/internal quality validation/i)).first(),
  auditLogMenu: (page) => page.locator('[data-testid="menu-audit-log"]').or(page.getByRole('link', { name: /audit log/i })).or(page.getByText(/audit log/i)).first(),
  accessDeniedMessage: (page) => page.locator('[data-testid="access-denied"]').or(page.getByText(/access denied/i)).or(page.getByText(/insufficient privileges/i)).first()
};

module.exports = locators;
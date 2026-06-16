const locators = {
  dashboard: (page) => page.locator('[data-testid="dashboard"], .dashboard, #dashboard').first(),
  welcomeMessage: (page) => page.locator('[data-testid="welcome-message"], .welcome-message, h1').first(),
  classListLink: (page) => page.locator('a:has-text("Class List"), [data-testid="class-list-link"], nav a[href*="class-list"]').first(),
  navigationMenu: (page) => page.locator('nav, [role="navigation"], .navigation').first()
};

module.exports = locators;
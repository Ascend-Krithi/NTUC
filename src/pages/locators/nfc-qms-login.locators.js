const locators = {
  usernameField: (page) => page.locator('input[name="username"], input[id="username"], input[type="text"]').first(),
  passwordField: (page) => page.locator('input[name="password"], input[id="password"], input[type="password"]').first(),
  loginButton: (page) => page.locator('button[type="submit"], button:has-text("Login"), input[type="submit"]').first(),
  dashboard: (page) => page.locator('[data-testid="dashboard"], .dashboard, #dashboard').first(),
  mainMenu: (page) => page.locator('[data-testid="main-menu"], .main-menu, nav').first()
};

module.exports = locators;
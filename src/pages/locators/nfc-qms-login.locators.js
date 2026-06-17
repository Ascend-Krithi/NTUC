const locators = {
  usernameField: (page) => page.locator('[data-testid="username-input"]').or(page.locator('input[name="username"]')).or(page.locator('input[type="text"][placeholder*="username" i]')).first(),
  passwordField: (page) => page.locator('[data-testid="password-input"]').or(page.locator('input[name="password"]')).or(page.locator('input[type="password"]')).first(),
  loginButton: (page) => page.locator('[data-testid="login-button"]').or(page.getByRole('button', { name: /login/i })).first(),
  errorMessage: (page) => page.locator('[data-testid="error-message"]').or(page.locator('.error-message')).or(page.locator('[role="alert"]')).first()
};

module.exports = locators;
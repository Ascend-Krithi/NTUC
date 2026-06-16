const locators = {
  usernameInput: (page) => page.locator('input[name="username"], input[type="email"], #username').first(),
  passwordInput: (page) => page.locator('input[name="password"], input[type="password"], #password').first(),
  loginButton: (page) => page.locator('button[type="submit"], button:has-text("Login"), button:has-text("Sign In")').first(),
  loginPage: (page) => page.locator('form, [data-testid="login-form"]').first(),
  errorMessage: (page) => page.locator('.error-message, [role="alert"], .alert-danger').first()
};

module.exports = locators;
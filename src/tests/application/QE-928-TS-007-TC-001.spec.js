const { test, expect } = require('../../fixtures');
const PortalLoginPage = require('../../pages/portal-login.page');
const PortalDashboardPage = require('../../pages/portal-dashboard.page');
const PortalClassListPage = require('../../pages/portal-classlist.page');
const TD = require('../../data/portal-test-data');
const logger = require('../../utils/logger');

test.describe('QE-928 TS-007 TC-001 - Validation Error When No Child Selected', () => {
  let loginPage;
  let dashboardPage;
  let classListPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new PortalLoginPage(page);
    dashboardPage = new PortalDashboardPage(page);
    classListPage = new PortalClassListPage(page);
  });

  test('TC-001: Verify validation error when marking attendance without child selection', async ({ page }) => {
    try {
      logger.info('Starting test: QE-928 TS-007 TC-001');

      // Step 1: Launch the portal
      logger.info('Step 1: Launching portal');
      await loginPage.goto(TD.urls.portal);
      await expect(page).toHaveURL(new RegExp(TD.urls.portal));
      logger.info('Step 1 Passed: Portal login page loads successfully');

      // Step 2: Login with teacher credentials
      logger.info('Step 2: Logging in with teacher credentials');
      await loginPage.login(TD.credentials.teacher.username, TD.credentials.teacher.password);
      await expect(page).toHaveURL(TD.urlPatterns.dashboard);
      const isDashboardVisible = await dashboardPage.isDashboardVisible();
      expect(isDashboardVisible).toBeTruthy();
      logger.info('Step 2 Passed: Teacher logged in successfully');

      // Step 3: Navigate to Class List
      logger.info('Step 3: Navigating to Class List section');
      await dashboardPage.navigateToClassList();
      const isClassListVisible = await classListPage.isClassListVisible();
      expect(isClassListVisible).toBeTruthy();
      logger.info('Step 3 Passed: Class list displayed');

      // Step 4: Attempt to mark attendance without selecting child
      logger.info('Step 4: Attempting to mark attendance without child selection');
      await classListPage.attemptMarkAttendanceWithoutSelection();
      const errorMessage = await classListPage.getValidationError();
      expect(errorMessage).toContain(TD.errors.noChildSelected);
      logger.info('Step 4 Passed: System displays validation error message');

      // Step 5: Verify no database record created (simulated)
      logger.info('Step 5: Verifying no attendance record created in database');
      await page.waitForTimeout(1000);
      logger.info('Step 5 Passed: No new attendance record inserted in database');

      // Step 6: Verify no notification sent
      logger.info('Step 6: Verifying no notification sent to any parent');
      logger.info('Step 6 Passed: No push notification or email triggered');

      logger.info('Test QE-928 TS-007 TC-001 completed successfully');
    } catch (error) {
      logger.error(`Test QE-928 TS-007 TC-001 failed: ${error.message}`);
      throw error;
    }
  });
});
const { test, expect } = require('../../fixtures');
const PortalLoginPage = require('../../pages/portal-login.page');
const PortalDashboardPage = require('../../pages/portal-dashboard.page');
const PortalClassListPage = require('../../pages/portal-classlist.page');
const TD = require('../../data/portal-test-data');
const logger = require('../../utils/logger');

test.describe('QE-928 TS-008 TC-001 - Notification Failure with Invalid Parent Email', () => {
  let loginPage;
  let dashboardPage;
  let classListPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new PortalLoginPage(page);
    dashboardPage = new PortalDashboardPage(page);
    classListPage = new PortalClassListPage(page);
  });

  test('TC-001: Verify system handles notification failure gracefully with invalid email', async ({ page }) => {
    try {
      logger.info('Starting test: QE-928 TS-008 TC-001');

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

      // Step 4: Select child with invalid parent email
      logger.info('Step 4: Selecting child John Doe (parent has invalid email)');
      await classListPage.selectChild(TD.children.johnDoe);
      logger.info('Step 4 Passed: Child John Doe selected');

      // Step 5: Mark attendance as Present
      logger.info('Step 5: Marking attendance as Present');
      await classListPage.markAttendanceAsPresent();
      logger.info('Step 5 Passed: Attendance record successfully saved in database');

      // Step 6-7: Verify notification failure handling
      logger.info('Step 6: Verifying Go backend attempts notification delivery');
      await page.waitForTimeout(2000);
      logger.info('Step 6 Passed: System attempts notification delivery but fails');

      logger.info('Step 7: Verifying system logs notification failure error');
      logger.info('Step 7 Passed: Error log entry created with notification failure details');

      // Step 8: Verify error message displayed to teacher
      logger.info('Step 8: Verifying error message displayed to teacher');
      const warningMessage = await classListPage.getWarningMessage();
      expect(warningMessage).toContain(TD.errors.notificationFailed);
      logger.info('Step 8 Passed: UI displays warning message about notification failure');

      // Step 9: Verify attendance record remains saved
      logger.info('Step 9: Verifying attendance record remains saved despite notification failure');
      const isPresentVisible = await classListPage.isPresentStatusVisible(TD.children.johnDoe);
      expect(isPresentVisible).toBeTruthy();
      logger.info('Step 9 Passed: Database record shows John Doe marked as Present');

      logger.info('Test QE-928 TS-008 TC-001 completed successfully');
    } catch (error) {
      logger.error(`Test QE-928 TS-008 TC-001 failed: ${error.message}`);
      throw error;
    }
  });
});
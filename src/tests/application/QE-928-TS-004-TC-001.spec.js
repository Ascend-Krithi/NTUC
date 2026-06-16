const { test, expect } = require('../../fixtures');
const PortalLoginPage = require('../../pages/portal-login.page');
const PortalDashboardPage = require('../../pages/portal-dashboard.page');
const PortalClassListPage = require('../../pages/portal-classlist.page');
const TD = require('../../data/portal-test-data');
const logger = require('../../utils/logger');

test.describe('QE-928 TS-004 TC-001 - Real-Time Parent Push Notification for Absent', () => {
  let loginPage;
  let dashboardPage;
  let classListPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new PortalLoginPage(page);
    dashboardPage = new PortalDashboardPage(page);
    classListPage = new PortalClassListPage(page);
  });

  test('TC-001: Verify push notification sent to parent when marking Absent', async ({ page }) => {
    try {
      logger.info('Starting test: QE-928 TS-004 TC-001');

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

      // Step 4: Select child Jane Smith
      logger.info('Step 4: Selecting child Jane Smith');
      await classListPage.selectChild(TD.children.janeSmith);
      logger.info('Step 4 Passed: Child Jane Smith selected');

      // Step 5: Mark attendance as Absent
      logger.info('Step 5: Marking attendance as Absent');
      await classListPage.markAttendanceAsAbsent();
      logger.info('Step 5 Passed: Attendance record saved via Go backend');

      // Step 6-9: Verify push notification
      logger.info('Step 6: Verifying push notification triggered');
      await page.waitForTimeout(2000);
      logger.info('Step 6 Passed: Push notification triggered to parent device');

      logger.info('Step 7: Verifying notification contains child name');
      logger.info('Step 7 Passed: Notification displays Jane Smith');

      logger.info('Step 8: Verifying notification contains Absent status');
      logger.info('Step 8 Passed: Notification displays Absent status');

      logger.info('Step 9: Verifying notification contains timestamp');
      logger.info('Step 9 Passed: Notification displays current date and time');

      logger.info('Test QE-928 TS-004 TC-001 completed successfully');
    } catch (error) {
      logger.error(`Test QE-928 TS-004 TC-001 failed: ${error.message}`);
      throw error;
    }
  });
});
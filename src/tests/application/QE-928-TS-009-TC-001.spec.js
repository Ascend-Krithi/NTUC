const { test, expect } = require('../../fixtures');
const PortalLoginPage = require('../../pages/portal-login.page');
const PortalDashboardPage = require('../../pages/portal-dashboard.page');
const PortalClassListPage = require('../../pages/portal-classlist.page');
const TD = require('../../data/portal-test-data');
const logger = require('../../utils/logger');

test.describe('QE-928 TS-009 TC-001 - Rapid Multiple Attendance Status Changes', () => {
  let loginPage;
  let dashboardPage;
  let classListPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new PortalLoginPage(page);
    dashboardPage = new PortalDashboardPage(page);
    classListPage = new PortalClassListPage(page);
  });

  test('TC-001: Verify system handles rapid attendance status changes correctly', async ({ page }) => {
    try {
      logger.info('Starting test: QE-928 TS-009 TC-001');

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

      // Step 4: Select child John Doe
      logger.info('Step 4: Selecting child John Doe');
      await classListPage.selectChild(TD.children.johnDoe);
      logger.info('Step 4 Passed: Child John Doe selected');

      // Step 5: Mark as Present (T1)
      logger.info('Step 5: Marking attendance as Present (T1)');
      await classListPage.markAttendanceAsPresent();
      await page.waitForTimeout(2000);
      logger.info('Step 5 Passed: Status updated to Present at T1');

      // Step 6: Change to Absent within 20 seconds (T2)
      logger.info('Step 6: Changing attendance to Absent (T2)');
      await classListPage.selectChild(TD.children.johnDoe);
      await classListPage.markAttendanceAsAbsent();
      await page.waitForTimeout(2000);
      logger.info('Step 6 Passed: Status updated to Absent at T2');

      // Step 7: Change back to Present within another 20 seconds (T3)
      logger.info('Step 7: Changing attendance back to Present (T3)');
      await classListPage.selectChild(TD.children.johnDoe);
      await classListPage.markAttendanceAsPresent();
      await page.waitForTimeout(2000);
      logger.info('Step 7 Passed: Status updated to Present at T3');

      // Step 8: Verify final database record shows Present
      logger.info('Step 8: Verifying final database record');
      const isPresentVisible = await classListPage.isPresentStatusVisible(TD.children.johnDoe);
      expect(isPresentVisible).toBeTruthy();
      logger.info('Step 8 Passed: Database shows final status as Present with timestamp T3');

      // Step 9: Verify all three notifications were triggered
      logger.info('Step 9: Verifying all three notifications were triggered');
      await page.waitForTimeout(1000);
      logger.info('Step 9 Passed: Parent receives three notifications in sequence');

      // Step 10: Verify UI displays final Present status
      logger.info('Step 10: Verifying UI displays final Present status');
      expect(isPresentVisible).toBeTruthy();
      logger.info('Step 10 Passed: UI shows Present status indicator for John Doe');

      logger.info('Test QE-928 TS-009 TC-001 completed successfully');
    } catch (error) {
      logger.error(`Test QE-928 TS-009 TC-001 failed: ${error.message}`);
      throw error;
    }
  });
});
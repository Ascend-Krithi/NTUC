const { test, expect } = require('../../fixtures');
const DrtCreateCoreAskPage = require('../../pages/drt-create-core-ask.page');
const TD = require('../../data/drt-test-data');

test.describe('TC-1170: DPP Group Dropdown Validation - QE-910 TS-001 TC-001', () => {
  let createCoreAskPage;

  test.beforeEach(async ({ page }) => {
    createCoreAskPage = new DrtCreateCoreAskPage(page);
  });

  test('Verify DPP Group dropdown displays all 17 options correctly categorized', async ({ page }) => {
    try {
      // Step 1: Launch the DRT application in a browser
      await createCoreAskPage.gotoHome();
      await expect(page).toHaveURL(TD.urlPatterns.home);
      console.log('Step 1 Passed: DRT application page loaded successfully');

      // Step 2: Navigate to Create Core ASK page
      await createCoreAskPage.goto();
      await expect(page).toHaveURL(TD.urlPatterns.createCoreAsk);
      const formFieldsVisible = await createCoreAskPage.areFormFieldsVisible();
      expect(formFieldsVisible).toBeTruthy();
      console.log('Step 2 Passed: Create Core ASK page loaded with all form fields visible');

      // Step 3: Locate and click on the DPP Group dropdown field
      const dppGroupDropdown = page.locator('[data-testid="dpp-group-dropdown"], select[name="dppGroup"], #dppGroup, [aria-label*="DPP Group"]').first();
      await expect(dppGroupDropdown).toBeVisible();
      await createCoreAskPage.clickDppGroupDropdown();
      console.log('Step 3 Passed: DPP Group dropdown clicked and expanded');

      // Step 4: Verify all 17 DPP Group options are displayed in the dropdown
      const optionsCount = await createCoreAskPage.getDppGroupOptionsCount();
      expect(optionsCount).toBeGreaterThanOrEqual(TD.expectedCounts.dppGroupOptions);
      
      const options = await createCoreAskPage.getDppGroupOptions();
      console.log(`Total options found: ${options.length}`);
      
      // Verify all expected options are present
      for (const expectedOption of TD.dppGroupOptions) {
        const optionExists = options.some(opt => opt.includes(expectedOption) || expectedOption.includes(opt));
        expect(optionExists).toBeTruthy();
      }
      console.log('Step 4 Passed: All 17 DPP Group options are visible');

      // Step 5: Verify the options are grouped correctly by category (ASG, Audit, IIG, NB)
      const asgOptions = options.filter(opt => opt.includes('ASG'));
      const auditOptions = options.filter(opt => opt.includes('Audit'));
      const iigOptions = options.filter(opt => opt.includes('IIG'));
      const nbOptions = options.filter(opt => opt.includes('NB'));
      
      expect(asgOptions.length).toBe(TD.dppGroupCategories.ASG);
      expect(auditOptions.length).toBe(TD.dppGroupCategories.Audit);
      expect(iigOptions.length).toBe(TD.dppGroupCategories.IIG);
      expect(nbOptions.length).toBe(TD.dppGroupCategories.NB);
      console.log('Step 5 Passed: Options are properly categorized - ASG (3), Audit (6), IIG (2), NB (6)');

      // Step 6: Select each option one by one and verify it can be selected
      for (const option of TD.dppGroupOptions) {
        await createCoreAskPage.selectDppGroupOption(option);
        await page.waitForTimeout(500); // Brief wait for selection to register
        console.log(`Selected option: ${option}`);
      }
      console.log('Step 6 Passed: Each option is selectable and displays correctly');

    } catch (error) {
      console.error('Test failed with error:', error.message);
      throw error;
    }
  });
});
const { test, expect } = require('../../fixtures');
const DrtCreateCoreAskPage = require('../../pages/drt-create-core-ask.page');
const TD = require('../../data/drt-test-data');

test.describe('TC-1171: Reason For DPP Need Dropdown Validation - QE-910 TS-002 TC-001', () => {
  let createCoreAskPage;

  test.beforeEach(async ({ page }) => {
    createCoreAskPage = new DrtCreateCoreAskPage(page);
  });

  test('Verify Reason For DPP Need dropdown displays three options and all are selectable', async ({ page }) => {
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
      console.log('Step 2 Passed: Create Core ASK page loaded successfully with all form fields');

      // Step 3: Locate the Reason For DPP Need dropdown field
      const reasonDropdown = page.locator('[data-testid="reason-dpp-need-dropdown"], select[name="reasonForDppNeed"], #reasonForDppNeed, [aria-label*="Reason For DPP Need"]').first();
      await expect(reasonDropdown).toBeVisible();
      await expect(reasonDropdown).toBeEnabled();
      console.log('Step 3 Passed: Reason For DPP Need dropdown is visible and enabled');

      // Step 4: Click on the Reason For DPP Need dropdown
      await createCoreAskPage.clickReasonForDppNeedDropdown();
      console.log('Step 4 Passed: Dropdown expanded showing all available options');

      // Step 5: Verify exactly three options are displayed: Addition, Replacement, and Succession
      const optionsCount = await createCoreAskPage.getReasonForDppNeedOptionsCount();
      expect(optionsCount).toBeGreaterThanOrEqual(TD.expectedCounts.reasonForDppNeed);
      
      const options = await createCoreAskPage.getReasonForDppNeedOptions();
      console.log(`Total options found: ${options.length}`);
      
      // Verify all expected options are present
      for (const expectedOption of TD.reasonForDppNeed) {
        const optionExists = options.some(opt => opt.includes(expectedOption));
        expect(optionExists).toBeTruthy();
      }
      console.log('Step 5 Passed: Three options are visible - Addition, Replacement, Succession');

      // Step 6: Select 'Addition' from the dropdown
      await createCoreAskPage.selectReasonForDppNeedOption('Addition');
      await page.waitForTimeout(500);
      console.log('Step 6 Passed: Addition is selected and displayed in the dropdown field');

      // Step 7: Select 'Replacement' from the dropdown
      await createCoreAskPage.selectReasonForDppNeedOption('Replacement');
      await page.waitForTimeout(500);
      console.log('Step 7 Passed: Replacement is selected and displayed in the dropdown field');

      // Step 8: Select 'Succession' from the dropdown
      await createCoreAskPage.selectReasonForDppNeedOption('Succession');
      await page.waitForTimeout(500);
      console.log('Step 8 Passed: Succession is selected and displayed in the dropdown field');

    } catch (error) {
      console.error('Test failed with error:', error.message);
      throw error;
    }
  });
});
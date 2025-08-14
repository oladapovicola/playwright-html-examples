import { test, expect } from '@playwright/test';


// needed to open a page locally



test.beforeEach( async ({ page }) => {
    const path = require('path');
    const filePath = `file://${path.resolve('resource/dummy-order.html')}`;
    await page.goto(filePath);

})


// we pass 'page' which is already prepared - local html opened
test('button disabled initially', async ({ page }) => {
    // no action required
    // just verify element
    await expect (page.getByTestId('submit-order')).toBeDisabled()

});

test('button enabled once values are inputted', async ({ page }) => {
    // no action required
    // step 1.  fill username
    // data-testId= username
    await page.getByTestId('username').fill('random-name')
    await page.getByTestId('email').fill('hello@example.com')
    // assert step; check that button is enabled

    await expect (page.getByTestId('submit-order')).toBeEnabled()

});

test.only('OK pop-up appears once place order button clicked', async ({ page }) => {
    // no action required
    // step 1.  fill username
    // data-testId= username
    await page.getByTestId('username').fill('random-name')
    await page.getByTestId('email').fill('hello@example.com')
    // assert step; check that button is enabled

    await page.getByTestId('submit-order').click()
    // assert check that OK pop-up is visible
    // locate by id='popup-message' (no data-testid)
    //
    await expect(page.locator ('#popup-message')).toBeVisible()

});
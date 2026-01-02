const { test, expect } = require('@playwright/test');

test('First Playwright test', async function ({ browser }) {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://ccnp-app.knocktest.com');

})

test('Playwright test without browser context', async function ({ page }) {
    await page.goto('https://ccnp-app.knocktest.com');
    console.log(await page.title());
    await expect(page).toHaveTitle('Knock | Better leasing results');
    // //entering incorrect values
    // await page.locator('#input_0').fill('qa_user');
    // await page.locator('#input_1').fill('qa_user');
    // await page.locator('[class*="md-primary "]').click();
    // const errorMsg = await page.locator('[class*="knock-alert"]').textContent();
    // console.log(errorMsg);
    // await expect(page.locator('[class*="knock-alert"]')).toContainText('Invalid username / password combination.');
    //entering correct values
    await page.locator('#input_0').fill('');
    await page.locator('#input_0').fill('qa_user');
    await page.locator('#input_1').fill('');
    await page.locator('#input_1').fill('qa_user123!');
    await page.locator('[class*="md-primary "]').click();
    //await page.waitForLoadState('networkidle');
    // await expect(page).toHaveTitle(/Knock | To-Do List/);
    // console.log(page.title());
    //await page.goto('https://ccnp-app.knocktest.com/manager/account/preferences');
    await page.locator('.o-user__info').click();
    await page.locator('.MuiListItemText-root span').nth(1).click();
    await page.waitForLoadState('networkidle');
    await page.locator('md-tab-item[aria-selected="false"]', { hasText: 'Preferences' }).click();
    await page.locator('label.md-static').first().waitFor();
    //await page.screenshot({ path: 'screenshots/homepage.png' });
    const timeSlotForMonday = page.locator('[ng-change="onStartChanged(day)"]').nth(0);
    //select by text
    await timeSlotForMonday.selectOption("11:30 am");
    await page.pause();
})

test.only('Test to handle tabs and windows', async function ({ browser }) {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://ccnp-app.knocktest.com');
    await page.locator('#input_0').fill('qa_user');
    await page.locator('#input_1').fill('qa_user123!');
    await page.locator('[class*="md-primary "]').click();
    await page.locator('[icon="omnibar-switcher"]').click();
    //await page.pause();
    const [childPage] = await Promise.all(
        [
            context.waitForEvent('page'),
            await page.locator('.o-unified-switcher__name', { hasText: 'Centralized Leasing' }).click(),
        ])

    await expect(childPage.locator('[class*="MuiSwitch-input"]')).toBeChecked();
    console.log(await childPage.locator('[class*="MuiSwitch-input"]').isChecked);
    //fetch text from child and paste it in parent tab
    const badgeCount = await childPage.locator("[aria-label='Needs First Contact header'] + [aria-label='Person count badge'] > [class*='MuiBadge-badge']").textContent();
    await console.log("number of records present :-" + badgeCount);
    await page.locator("[class*='MuiSvgIcon'] + [class*='MuiTypography-body1']", {hasText: 'Search'}).click();
    await page.locator("#searchInput").fill(badgeCount);
    console.log(await page.locator("#searchInput").textContent()); // doesnt print as DOM has nothing when loading
    console.log(await page.locator("#searchInput").inputValue()); //altered after DOM is opened so prints
    //await page.pause();
})
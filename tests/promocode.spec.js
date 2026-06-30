const { test } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const PromocodePage = require('../pages/PromocodePage');

test('Create Promocode Test', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const promocodePage = new PromocodePage(page);

    // Step 1: Open the CMS (baseURL comes from playwright.config.js)
    await loginPage.navigate('/');

    // Step 2: Login
    await loginPage.login(process.env.CMS_USERNAME, process.env.CMS_PASSWORD);
    await page.waitForTimeout(6000);

    // Step 3: Search for "promotion" and open the Promotion menu
    await promocodePage.search('promotion');
    await promocodePage.openPromotionMenu();

    // Step 4: Navigate to Promo Codes
    await promocodePage.goToPromoCodes();
    await page.waitForTimeout(3000);

    // Step 5: Create a promocode
    await promocodePage.clickCreate();
    // TODO: confirm form fields, then enable:
    // await promocodePage.createPromocode({ code: 'SAVE50' });

    await page.waitForTimeout(6000);
});

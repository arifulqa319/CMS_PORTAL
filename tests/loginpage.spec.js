const { test } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');

test('Login Test', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate('/');
    

    await loginPage.login(process.env.CMS_USERNAME, process.env.CMS_PASSWORD);
    await page.waitForTimeout(6000);
   
});
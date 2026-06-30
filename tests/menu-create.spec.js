const { test } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const MenuCreate = require('../pages/MenuCreate');
const menuData = require('../test-data/menuData.json');

test('Menu Create Test', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const menuCreate = new MenuCreate(page);
    await loginPage.navigate('/');
    await loginPage.login(process.env.CMS_USERNAME, process.env.CMS_PASSWORD);
     await page.waitForTimeout(6000);
    await menuCreate.search(menuData.authName);
  
        await menuCreate.clickAuth();
       
        await menuCreate.openAdminMenu();
       
        await menuCreate.clickCloseButton();
        await menuCreate.searchByDisplayName(menuData.displayName);
        await menuCreate.clickFilter();
        await page.waitForTimeout(6000);
      
        await menuCreate.openActionMenu(5);
        await menuCreate.clickUpdate();
        await menuCreate.clickTournamentName();
        const tournamentName = await menuCreate.getTournamentName();
        console.log(tournamentName);
       
        //await menuCreate.clickBackButton();
  
       
        await loginPage.navigate('/');
        await loginPage.login(process.env.CMS_USERNAME_PROD, process.env.CMS_PASSWORD_PROD);
         
});
const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const EquipmentPage = require('../pages/equipmentPage');

test('Create Equipment Type', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const equipmentPage = new EquipmentPage(page);

    // 1. Open CMS and log in via LoginPage (credentials from .env)
    await loginPage.navigate('/');
    await loginPage.login(process.env.CMS_USERNAME, process.env.CMS_PASSWORD);
    await equipmentPage.waitForDashboard();

    // 2. Navigate: Riders -> Equipment Charge -> Equipment Type
    await equipmentPage.navigateToEquipmentType();

    // 3. Create an equipment type named "bike"
    await equipmentPage.createEquipmentType('test-bike1');

    // 4. Confirm it was created
    await expect(page.getByText('test-bike')).toBeVisible();
});

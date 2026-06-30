const { expect } = require('@playwright/test');
const BasePage = require('./BasePage');

/**
 * Page Object for creating an Equipment Type.
 * Flow: (login via LoginPage) -> Riders -> Equipment Charge -> Equipment Type -> Create.
 * All locators are private to this page object.
 */
class EquipmentPage extends BasePage {
    // --- Sidebar navigation (search + menu tree, verified) ---
    #menuSearch;
    #ridersMenu;
    #equipmentChargeMenu;
    #equipmentTypeLink;

    // --- Equipment Type list + create form ---
    #createButton;
    #nameInput;
    #submitButton;

    constructor(page) {
        super(page);

        this.#menuSearch = page.getByPlaceholder('Search here. ( e.g. dashboard )');
        this.#ridersMenu = page.getByRole('button', { name: 'Riders' });
        this.#equipmentChargeMenu = page.getByRole('button', { name: 'Equipment Charge' });
        this.#equipmentTypeLink = page.getByRole('link', { name: 'Equipment Type' });

        // NOTE: confirm these three against the real create form (paste its HTML to verify).
        this.#createButton = page.getByRole('button', { name: 'Create' });
        this.#nameInput = page.getByRole('textbox', { name: 'Name' });
        this.#submitButton = page.getByRole('button', { name: 'Submit' });
    }

    /** Wait until the dashboard sidebar is ready (call after logging in via LoginPage). */
    async waitForDashboard() {
        await expect(this.#menuSearch).toBeVisible();
    }

    /** Filter the sidebar menu tree by name. */
    async searchMenu(menuName) {
        await this.fill(this.#menuSearch, menuName);
    }

    /** Riders -> Equipment Charge -> Equipment Type. */
    async navigateToEquipmentType() {
        await this.click(this.#ridersMenu);
        await this.click(this.#equipmentChargeMenu);
        await this.click(this.#equipmentTypeLink);
        await expect(this.page).toHaveURL(/equipment-type/);
    }

    async clickCreate() {
        await this.click(this.#createButton);
    }

    async enterEquipmentTypeName(name) {
        await this.fill(this.#nameInput, name);
    }

    async clickSubmit() {
        await this.click(this.#submitButton);
    }

    /** High-level helper: open the create form, fill the name, submit. */
    async createEquipmentType(name) {
        await this.clickCreate();
        await this.enterEquipmentTypeName(name);
        await this.clickSubmit();
    }
}

module.exports = EquipmentPage;

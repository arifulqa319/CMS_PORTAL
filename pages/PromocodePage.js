const BasePage = require('./BasePage');

class PromocodePage extends BasePage {
    constructor(page) {
        super(page);

        // --- Navigation (mirrors the proven pattern in MenuCreate.js) ---
        this.searchInput = page.getByPlaceholder('Search here. ( e.g. dashboard )');
        this.promotionMenu = page.getByText('Promotion', { exact: true });
        this.promoCodesLink = page.getByText('Promo Codes', { exact: true });

        // --- Promo Codes list page ---
        this.createButton = page.getByRole('button', { name: 'Create' });

        // --- Create Promo Code form ---
        // TODO: confirm field selectors against the real form (paste its HTML).
        this.codeInput = page.locator('input[name="code"]');
        this.saveButton = page.getByRole('button', { name: 'Save' });
    }

    async search(text) {
        await this.fill(this.searchInput, text);
        await this.pressEnter(this.searchInput);
    }

    async openPromotionMenu() {
        await this.promotionMenu.click();
    }

    async goToPromoCodes() {
        await this.promoCodesLink.click();
    }

    async clickCreate() {
        await this.createButton.click();
    }

    // TODO: extend with real fields once the form HTML is confirmed.
    async createPromocode(data) {
        await this.fill(this.codeInput, data.code);
        await this.saveButton.click();
    }
}

module.exports = PromocodePage;

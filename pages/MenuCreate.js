const BasePage = require('./BasePage');
class MenuCreate extends BasePage {
    constructor(page) {
        super(page);
         this.searchInput = page.getByPlaceholder('Search here. ( e.g. dashboard )');
         this.authButton = page.getByRole('button', {name: 'Auth'});
         this.adminMenu = page.getByText('Admin Menu');
         this.closeButton = page.locator('button.btn.btn-outline-primary').first();
         this.displayNameInput = page.getByPlaceholder('Search by display name');
        this.filterButton = page.getByRole('button', { name: 'Filter' });

        // Row action dropdown (three-dot menu)
       
        this.actionMenuButton = page.locator('button.styleDropdown.dropdown-toggle');
        this.viewOption = page.getByRole('button', { name: 'View' });
        this.updateOption = page.getByRole('button', { name: 'Update' });
        this.disableOption = page.getByRole('button', { name: 'Disable' });
        this.backButton = page.locator('a.btn.btn-outline-primary');
        this.nameInput = page.locator('input[name="name"]');

            
        


    }

     async search(text) {
        await this.fill(this.searchInput, text);
        await this.pressEnter(this.searchInput);
    }
      async clickAuth() {
        await this.authButton.click();
    }
      async openAdminMenu() {
        await this.adminMenu.click();
    }
     async clickCloseButton() {
        await this.closeButton.click();
    }
        async searchByDisplayName(name) {
        await this.displayNameInput.fill(name);
    }
     async clickFilter() {
        await this.filterButton.click();
    }

    // Opens the three-dot action dropdown. Pass an index for a specific row (defaults to first).
    async openActionMenu(rowIndex) {
        await this.actionMenuButton.nth(rowIndex).click();
    }
    async clickView() {
        await this.viewOption.click();
    }
    async clickUpdate() {
        await this.updateOption.click();
    }
    async clickDisable() {
        await this.disableOption.click();
    }
    async clickBackButton() {
    await this.backButton.click();
} 
async clickTournamentName() {
    await this.nameInput.click();
}
  async getTournamentName() {
    return await this.nameInput.inputValue();
  }
}
module.exports = MenuCreate;
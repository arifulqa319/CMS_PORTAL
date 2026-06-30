class BasePage
{
     constructor(page){
        this.page= page;
     }    
        async navigate(url) {
        await this.page.goto(url);
    }
     async click(locator) {
        await locator.click();
    }

    async fill(locator, text) {
        await locator.fill(text);
    }
    async pressEnter(locator) {
        await locator.press('Enter');
    }
      
}
module.exports = BasePage;
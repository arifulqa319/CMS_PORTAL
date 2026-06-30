const BasePage = require('./BasePage');
class LoginPage extends BasePage
{
    constructor(page){
        super(page);
        this.emailInput = page.locator('input[name="userName"]');
        this.passwordInput = page.locator('input[name="password"]');
        this.loginButton = page.locator('button[type="submit"]');

    }

      async login(email, password) {
        await this.fill(this.emailInput, email);
        await this.fill(this.passwordInput, password);
        await this.click(this.loginButton);
    }

}
module.exports = LoginPage;
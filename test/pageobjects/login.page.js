const BasePage = require('./base.page');

class LoginPage extends BasePage {
    get usernameField() { return $('~username'); }
    get passwordField() { return $('~password'); }
    get loginButton() { return $('~loginBtn'); }
    get errorMessage() { return $('~errorMessage'); }
    get successMessage() { return $('~successMessage'); }
    
    async login(username, password) {
        await this.setText(this.usernameField, username);
        await this.setText(this.passwordField, password);
        await this.clickElement(this.loginButton);
    }
    
    async getErrorMessage() {
        return await this.getText(this.errorMessage);
    }
    
    async isLoginSuccessful() {
        try {
            await this.waitForElement(this.successMessage, 5000);
            return true;
        } catch {
            return false;
        }
    }
    
    async clearFields() {
        await this.usernameField.clearValue();
        await this.passwordField.clearValue();
    }
}

module.exports = new LoginPage();
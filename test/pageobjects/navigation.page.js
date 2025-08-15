const BasePage = require('./base.page');

class NavigationPage extends BasePage {
    get homeTab() { return $('~Home'); }
    get webviewTab() { return $('~Webview'); }
    get loginTab() { return $('~Login'); }
    get formsTab() { return $('~Forms'); }
    get swipeTab() { return $('~Swipe'); }
    get dragTab() { return $('~Drag'); }
    
    async navigateToLogin() {
        await this.clickElement(this.loginTab);
    }
    
    async navigateToForms() {
        await this.clickElement(this.formsTab);
    }
    
    async navigateToHome() {
        await this.clickElement(this.homeTab);
    }
    
    async navigateToWebview() {
        await this.clickElement(this.webviewTab);
    }
    
    async navigateToSwipe() {
        await this.clickElement(this.swipeTab);
    }
    
    async navigateToDrag() {
        await this.clickElement(this.dragTab);
    }
}

module.exports = new NavigationPage();
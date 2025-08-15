const { expect } = require('chai');
const NavigationPage = require('../pageobjects/navigation.page');

describe('Navigation Tests', () => {
    it('CT006 - Navegação para tela de Login', async () => {
        await NavigationPage.navigateToLogin();
        expect(await $('~username').isDisplayed()).to.be.true;
    });

    it('CT007 - Navegação para tela de Forms', async () => {
        await NavigationPage.navigateToForms();
        expect(await $('~text-input').isDisplayed()).to.be.true;
    });

    it('CT008 - Navegação para tela de Webview', async () => {
        await NavigationPage.navigateToWebview();
        expect(await $('~webview').isDisplayed()).to.be.true;
    });
});
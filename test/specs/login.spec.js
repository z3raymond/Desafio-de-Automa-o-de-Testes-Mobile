const { expect } = require('chai');
const LoginPage = require('../pageobjects/login.page');
const testData = require('../data/testData.json');

describe('Login Tests', () => {
    beforeEach(async () => {
        await LoginPage.clearFields();
    });

    it('CT001 - Login com credenciais válidas', async () => {
        await LoginPage.login('standard_user', 'secret_sauce');
        expect(await LoginPage.isLoginSuccessful()).to.be.true;
    });

    testData.loginData.forEach((data, index) => {
        it(`CT001.${index + 1} - Login data-driven: ${data.username}`, async () => {
            await LoginPage.login(data.username, data.password);
            if (data.expected === 'success') {
                expect(await LoginPage.isLoginSuccessful()).to.be.true;
            } else {
                const errorMsg = await LoginPage.getErrorMessage();
                expect(errorMsg).to.not.be.empty;
            }
        });
    });

    it('CT002 - Login com usuário inválido', async () => {
        await LoginPage.login('invalidUser', 'validPass');
        const errorMsg = await LoginPage.getErrorMessage();
        expect(errorMsg).to.include('usuário');
    });

    it('CT003 - Login com senha inválida', async () => {
        await LoginPage.login('validUser', 'invalidPass');
        const errorMsg = await LoginPage.getErrorMessage();
        expect(errorMsg).to.include('senha');
    });

    it('CT004 - Login com campos vazios', async () => {
        await LoginPage.login('', '');
        const errorMsg = await LoginPage.getErrorMessage();
        expect(errorMsg).to.include('obrigatório');
    });

    it('CT005 - Login apenas com usuário preenchido', async () => {
        await LoginPage.login('validUser', '');
        const errorMsg = await LoginPage.getErrorMessage();
        expect(errorMsg).to.include('senha');
    });
});
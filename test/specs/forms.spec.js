const { expect } = require('chai');
const FormsPage = require('../pageobjects/forms.page');
const testData = require('../data/testData.json');

describe('Forms Tests', () => {
    beforeEach(async () => {
        await FormsPage.clearForm();
    });

    testData.formData.forEach((data, index) => {
        it(`CT006.${index + 1} - Preenchimento data-driven: ${data.name}`, async () => {
            await FormsPage.fillForm(data.name, data.email, data.phone, data.dropdown);
            await FormsPage.submitForm();
            expect(await FormsPage.isFormSubmitted()).to.be.true;
        });
    });

    it('CT009 - Formulário com email inválido', async () => {
        await FormsPage.fillForm('João Silva', 'email-inválido', '11999999999', 'option1');
        await FormsPage.submitForm();
        const error = await FormsPage.getValidationError();
        expect(error).to.include('email');
    });

    it('CT008 - Formulário com campos obrigatórios vazios', async () => {
        await FormsPage.fillForm('', '', '', '');
        await FormsPage.submitForm();
        const error = await FormsPage.getValidationError();
        expect(error).to.include('obrigatório');
    });

    it('CT009 - Formulário com telefone inválido', async () => {
        await FormsPage.fillForm('João Silva', 'joao@email.com', '123', 'option1');
        await FormsPage.submitForm();
        const error = await FormsPage.getValidationError();
        expect(error).to.include('telefone');
    });

    it('CT010 - Navegação e seleção no dropdown', async () => {
        await FormsPage.fillForm('João Silva', 'joao@email.com', '11999999999', 'option2');
        await FormsPage.submitForm();
        expect(await FormsPage.isFormSubmitted()).to.be.true;
    });
});
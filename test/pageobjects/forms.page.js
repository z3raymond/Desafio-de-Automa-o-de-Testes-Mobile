const BasePage = require('./base.page');

class FormsPage extends BasePage {
    get nameField() { return $('~nameField'); }
    get emailField() { return $('~emailField'); }
    get phoneField() { return $('~phoneField'); }
    get dropdown() { return $('~dropdown'); }
    get submitButton() { return $('~submitBtn'); }
    get successAlert() { return $('~successAlert'); }
    get validationError() { return $('~validationError'); }
    
    async fillForm(name, email, phone, dropdownOption) {
        await this.setText(this.nameField, name);
        await this.setText(this.emailField, email);
        await this.setText(this.phoneField, phone);
        
        if (dropdownOption) {
            await this.clickElement(this.dropdown);
            await $(`~${dropdownOption}`).click();
        }
    }
    
    async submitForm() {
        await this.clickElement(this.submitButton);
    }
    
    async isFormSubmitted() {
        try {
            await this.waitForElement(this.successAlert, 5000);
            return true;
        } catch {
            return false;
        }
    }
    
    async getValidationError() {
        return await this.getText(this.validationError);
    }
    
    async clearForm() {
        await this.nameField.clearValue();
        await this.emailField.clearValue();
        await this.phoneField.clearValue();
    }
}

module.exports = new FormsPage();
class BasePage {
    async waitForElement(element, timeout = 10000) {
        await element.waitForDisplayed({ timeout });
    }
    
    async clickElement(element) {
        await this.waitForElement(element);
        await element.click();
    }
    
    async setText(element, text) {
        await this.waitForElement(element);
        await element.setValue(text);
    }
    
    async getText(element) {
        await this.waitForElement(element);
        return await element.getText();
    }
    
    async takeScreenshot(name) {
        await driver.saveScreenshot(`./screenshots/${name}.png`);
    }
}

module.exports = BasePage;
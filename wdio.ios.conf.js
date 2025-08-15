const { config } = require('./wdio.conf.js');

config.capabilities = [{
    platformName: 'iOS',
    'appium:deviceName': 'iPhone Simulator',
    'appium:platformVersion': '15.0',
    'appium:app': './apps/native-demo-app.app',
    'appium:automationName': 'XCUITest',
    'appium:newCommandTimeout': 240
}];

exports.config = config;
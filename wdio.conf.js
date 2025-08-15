exports.config = {
    runner: 'local',
    port: 4723,
    
    specs: [
        './test/specs/**/*.js'
    ],
    
    exclude: [],
    
    maxInstances: 1,
    
    capabilities: [{
        platformName: 'Android',
        'appium:deviceName': 'Android Emulator',
        'appium:platformVersion': '11.0',
        'appium:app': './apps/native-demo-app.apk',
        'appium:automationName': 'UiAutomator2',
        'appium:newCommandTimeout': 240,
        'appium:connectHardwareKeyboard': true
    }],
    
    logLevel: 'info',
    bail: 0,
    baseUrl: 'http://localhost',
    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,
    
    services: [
        ['appium', {
            args: {
                address: 'localhost',
                port: 4723,
                relaxedSecurity: true
            },
            logPath: './logs/'
        }]
    ],
    
    framework: 'mocha',
    reporters: [
        'spec',
        ['allure', {
            outputDir: 'allure-results',
            disableWebdriverStepsReporting: true,
            disableWebdriverScreenshotsReporting: false,
        }]
    ],
    
    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    },
    
    beforeTest: async function (test, context) {
        await driver.setImplicitTimeout(10000);
    },
    
    afterTest: async function(test, context, { error, result, duration, passed, retries }) {
        if (error) {
            const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
            const filename = `${test.title.replace(/\s+/g, '_')}_${timestamp}`;
            await driver.saveScreenshot(`./screenshots/${filename}.png`);
        }
    },
    
    onComplete: function(exitCode, config, capabilities, results) {
        console.log('**** Test execution completed ****');
        console.log(`Total tests: ${results.passed + results.failed}`);
        console.log(`Passed: ${results.passed}`);
        console.log(`Failed: ${results.failed}`);
    },
    
    suites: {
        android: [
            './test/specs/login.spec.js',
            './test/specs/forms.spec.js',
            './test/specs/navigation.spec.js'
        ],
        ios: [
            './test/specs/login.spec.js',
            './test/specs/forms.spec.js',
            './test/specs/navigation.spec.js'
        ],
        smoke: [
            './test/specs/login.spec.js'
        ],
        regression: [
            './test/specs/**/*.spec.js'
        ]
    }
};
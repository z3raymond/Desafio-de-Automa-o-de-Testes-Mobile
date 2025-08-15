const { config } = require('./wdio.conf.js');

config.user = process.env.BROWSERSTACK_USERNAME;
config.key = process.env.BROWSERSTACK_ACCESS_KEY;
config.hostname = 'hub-cloud.browserstack.com';

config.capabilities = [
    {
        'bstack:options': {
            deviceName: 'Samsung Galaxy S22',
            osVersion: '12.0',
            projectName: 'Mobile Automation Tests',
            buildName: 'Native Demo App Tests',
            sessionName: 'Android Tests'
        },
        platformName: 'Android',
        'appium:app': 'bs://your-app-id-here'
    },
    {
        'bstack:options': {
            deviceName: 'iPhone 13',
            osVersion: '15',
            projectName: 'Mobile Automation Tests', 
            buildName: 'Native Demo App Tests',
            sessionName: 'iOS Tests'
        },
        platformName: 'iOS',
        'appium:app': 'bs://your-ios-app-id-here'
    }
];

config.services = [
    ['browserstack', {
        browserstackLocal: false
    }]
];

exports.config = config;
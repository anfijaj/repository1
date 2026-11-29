const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
    testDir: './tests',

    timeout: 60000,

    expect: {
        timeout: 10000
    },

    use: {
        browserName: 'chromium',
        headless: false,
        viewport: {
            width: 1366,
            height: 768
        },
        screenshot: 'only-on-failure',
        trace: 'retain-on-failure'
    }
});
const config = {
    import: [
        'tsx',
        './tests/step-definitions/**/*.ts',
        './tests/pages/**/*.ts',
        './tests/utils/**/*.ts',
        './tests/support/*.ts'
    ],
    paths: ['./tests/features/*.feature'],
    forceExit: true,
    format: [
        'json:./test-output/reports/cucumber-report.json',
        'html:./test-output/reports/cucumber-report.html',
        '@cucumber/pretty-formatter',
        'progress-bar',
        'summary'
    ],
    formatOptions: {
        snippetInterface: 'async-await',
    },
    worldParameters: {
        headless: process.env.HEADLESS === 'true',
        browserOptions: {
            headless: process.env.HEADLESS === 'true',
            args: getBrowserArgs()
        }
    },
}

function getBrowserArgs(){
        if(process.env.HEADLESS === 'true') {
            return ['--headless', '--disable-gpu', '--no-sandbox', '--window-size=1920,1080'];
        }
        return ['--headed', '--disable-web-security', '--disable-features=VizDisplayCompositor', '--no-sandbox', '--window-size=1920,1080'];
}

export default config;
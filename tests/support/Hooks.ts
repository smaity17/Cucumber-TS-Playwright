import { Before, AfterStep, After, AfterAll, Status } from '@cucumber/cucumber';
import { CustomWorld } from '../support/World.ts';
import { PageActions } from '../utils/PageActions.ts';
import { runConfig } from '../configs/runConfig.ts';
import { ExtentReporter } from '../utils/ExtentReporter.ts';
import pino from 'pino';

const logger = pino();

Before({ name: 'Browser Setup' }, async function (this: CustomWorld, scenario) {
    this.featureName = scenario.gherkinDocument.feature!.name;
    this.testName = scenario.pickle.name;
    logger.info(`\n Starting scenario: ${this.testName}`);

    // Initialize browser
    const browserName = runConfig.browser
    await this.init(browserName);

    // Add scenario info to logs
    this.attach(`Started at: ${new Date().toISOString()}`, 'Start Time');
});

AfterStep(async function (this: CustomWorld, scenario) {
    const action = new PageActions(this);
    action.dispose();
    if (scenario.result?.status === Status.FAILED) {
        const scenarioName = scenario.pickle.name.replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_]/g, '');
        const screenshot = await this.takeScreenshot(scenarioName);
        this.attach(screenshot, 'image/png');
    }
});

After(async function (this: CustomWorld, scenario) {
    if (scenario.result?.status === Status.FAILED) {
        const url = this.page.url();
        this.attach(`Failed on URL: ${url}`, 'text/plain');

        // Capture page title
        const title = await this.page.title();
        this.attach(`Page title: ${title}`, 'text/plain');

        // Capture console errors
        const logs = await this.page.evaluate(() => {
            const errors = (window as any).consoleErrors || [];
            return errors.join('\n');
        });

        if (logs) {
            this.attach(`Console Errors: ${logs}`, 'text/plain');
        }
    }
    this.attach(`Finished at: ${new Date().toISOString()}`, 'End Time');
})

AfterAll(async function () {
    logger.info('\n Generating Extent Report...');

    // Generate the extent report
    // await ExtentReporter.generateReportSummary();

    logger.info('Test suite completed!');
});
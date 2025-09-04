import { Given, When, Then, setDefaultTimeout } from '@cucumber/cucumber';
import { CustomWorld } from '../support/World.ts';
import { runConfig } from '../configs/runConfig.ts'
import { PageActions } from '../utils/PageActions.ts';
import pino from 'pino';
import { PageInfo } from '../utils/PageInfo.ts';


setDefaultTimeout(40 * 1000);
const logger = pino();

Given('Website is loaded successfully and user {string} accept cookies', async function (this: CustomWorld, choice: string) {
    const pageInfo = new PageInfo(this);
    const action = new PageActions(this);

    await this.page.goto('about:blank');
    await this.page.goto(runConfig.baseUrl, {
        waitUntil: 'domcontentloaded',
        timeout: 30000
    });
    logger.info(`Region: ${pageInfo.region}`);
    if (pageInfo.region === 'EUROPE' && choice === 'does') {
        await action.click('Homepage.acceptCookie_button');
    } else {
        this.log(`Onetrust Cookie is not enabled on ${pageInfo.region} region`)
    }
    await action.click('Homepage.geolocationNo_button');
    await action.click('Homepage.closeSecondNotification_button');
    await action.click('Homepage.closeSecondNotification_button');
    await action.waitForLoad();
    await action.click('Homepage.closeFirstNotification_button');
});

Given('customer accesses the website as a {string} user', function (this: CustomWorld, userType: string) {
    // Write code here that turns the phrase above into concrete actions
    switch (userType.toUpperCase()) {
        case 'GUEST':
            this.log('Guest user - no login required');
            break;

        default:
            throw new Error(`Unknown user type: ${userType}`);
    }
});

Given(/.*wait for "(\d+)" second.*/, async function (this: CustomWorld, delay: number) {
    const action = new PageActions(this);
    action.sleep(delay);
});
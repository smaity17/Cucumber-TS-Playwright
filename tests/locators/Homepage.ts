import { BasePage } from "../support/BasePage.ts";
import {CustomWorld} from "../support/World.ts";
import playwright from 'playwright';

class Homepage extends BasePage{
    constructor(world: CustomWorld){
        super(world);
    }

    getLocator(locatorString: string): playwright.Locator | null{
        const locatorMap : Record<string, () => playwright.Locator> = {
            'acceptCookie_button': () => this.page.locator('#onetrust-accept-btn-handler'),
            'geolocationNo_button': () => this.page.getByTestId('chrome.notifications.button-no'),
            'closeFirstNotification_button': () => this.page.getByTitle('closes notification').first(),
            'closeSecondNotification_button': () => this.page.getByTitle('closes notification').nth(1)
        };
        const locatorFactory = locatorMap[locatorString];
        if(locatorFactory){
            return locatorFactory();
        }
        return null;
    }
}

export default Homepage;
import { CustomWorld } from '../support/World.ts';
import { BasePage } from '../support/BasePage.ts';
import playwright from 'playwright';

class Header extends BasePage {
    constructor(world: CustomWorld) {
        super(world);
    }
    getLocator(locatorString: string): playwright.Locator | null {
        const locatorMap : Record<string, () => playwright.Locator> = {
            'allProducts_link': () => this.page.locator('//*[starts-with(@class,"Navigationstyles__Navigation-sc-")]/ul[1]/li[1]'),
            'totalCategories_list' : () => this.page.locator('li[class^="CategoryFlyoutstyles__SuperMenuItem"]'),
            'allL1Category_link' : () => this.page.locator('//ul[contains(@class,"MenuLevel0Grid")]//li')
        }
        const locatorFactory = locatorMap[locatorString];
        return locatorFactory();
    }
}

export default Header;

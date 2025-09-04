import { BasePage } from "../support/BasePage.ts";
import { CustomWorld } from "../support/World.ts";
import playwright from 'playwright';
import pino from 'pino';

const logger = pino();
export class PageActions extends BasePage {
    private locatorCache = new Map<string, any>();
    constructor(world : CustomWorld){
        super(world);
    }
    async click(locator: string){
        const element = await this.findLocator(locator);
        if(element){
            await element.click();
        } else{
            logger.warn('Locator not present in the page');
        }
    }

    async getLocatorCount(locator: string): Promise<number> {
        const element = await this.findLocator(locator);
        return element ? await element.count() : 0;
    }

    async findLocator(locator: string): Promise<playwright.Locator | null> {
        try {
            const className = locator.split('.')[0];
            const locatorName = locator.split('.')[1];
            let instance = this.locatorCache.get(className);
            if(!instance){
                const module = await import(`../locators/${className}.ts`);
                const Cls = module.default;
                instance = new Cls(this.world);
                this.locatorCache.set(className, instance);
            }
            if (typeof instance.getLocator === 'function') {
                return instance.getLocator(locatorName);
            }
            logger.warn(`Locator is missing in ${className}`);
            return null;
        } catch (error) {
            logger.error(`Unable to fetch Locator due to: ${error}`);
            return null;
        }
    }

    sleep(delay: number){
        return new Promise(resolve => setTimeout(resolve, delay * 1000));
    }

    dispose() {
        this.locatorCache.clear();
    }
}
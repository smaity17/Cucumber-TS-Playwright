import { CustomWorld } from './World.ts';
import pino from 'pino';

const logger = pino();

export abstract class BasePage {
    protected world: CustomWorld;

    constructor(world: CustomWorld) {
        this.world = world;
    }

    get page() {
        return this.world.page;
    }

    get locator() {
        return this.world.locator;
    }

    async takeScreenshot(name: string): Promise<Buffer> {
        return await this.world.takeScreenshot(name);
    }

    async navigateTo(url: string): Promise<void> {
        await this.page.goto(url);
    }

    async waitForLoad(): Promise<void> {
        await this.page.waitForLoadState();
    }
}
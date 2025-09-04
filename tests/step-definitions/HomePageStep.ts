import { CustomWorld } from '../support/World.ts';
import { Given, When, Then, setDefaultTimeout } from '@cucumber/cucumber';
import { PageActions } from '../utils/PageActions.ts';
import { expect } from 'chai';

setDefaultTimeout(40 * 1000);

Then(/.*validate total "(\d+)".*are present under "([^"]*)"/, async function (this: CustomWorld, expectedOptions: number, locator: string) {
    const action = new PageActions(this);
    const totalOptions = await action.getLocatorCount(locator);
    this.log(`Total Elements: ${totalOptions}`);
    expect(totalOptions).to.equal(expectedOptions);
});

Then('user validated whether L1 categories are displaying for each L0Category in the overlay', async function (this: CustomWorld) {
    const action = new PageActions(this);
    const elements = await action.findLocator('Header.totalCategories_list');
    const totalElement = await action.getLocatorCount('Header.totalCategories_list');
    if(totalElement){
        for (let i = 0; i < totalElement - 2; i++) {
            const element = elements!.nth(i);
            await element.click();
            const totalL1Categories = await action.getLocatorCount('Header.allL1Category_link');
            expect(totalL1Categories).to.be.greaterThan(2)
        }
    }
});
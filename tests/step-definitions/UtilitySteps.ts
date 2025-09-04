import { Given, When, Then, setDefaultTimeout } from '@cucumber/cucumber';
import { PageActions } from '../utils/PageActions.ts';
import { CustomWorld } from '../support/World.ts';

setDefaultTimeout(40 * 1000);

When(/.*clicks on "(.*)"/, async function (this: CustomWorld, locator: string) {
  const action = new PageActions(this);
  await action.click(locator);
});

Given(/.*take screenshot/, async function(this: CustomWorld){
  const screenshot = await this.takeScreenshot(`screenshot`);
  this.attach(screenshot,'image/png');
})

Given(/.*take fullpage screenshot/, async function(this: CustomWorld){
  const screenshot = await this.takeFullPageScreenshot(`screenshot`);
  this.attach(screenshot,'image/png');
})
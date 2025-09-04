import { BasePage } from "../support/BasePage.ts";
import { CustomWorld } from "../support/World.ts";
import { runConfig } from '../configs/runConfig.ts';

export class PageInfo extends BasePage {
    constructor(world : CustomWorld){
        super(world);
    }

    get store() {
        const store = runConfig.baseUrl.split('://')[1].split('.')[0];
        return store === 'www' ? 'us' : store;
    }

    get region() {
        switch (runConfig.baseUrl.split('://')[1].split('.')[1]) {
            case 'farnell':
                return 'EUROPE';
            case 'element14':
                return 'APAC';
            case 'newark':
                return "NA";
        }
    }
}
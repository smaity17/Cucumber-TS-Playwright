import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({path : path.resolve(process.cwd(),'.env')});

export const runConfig = {
    baseUrl : process.env.BASE_URL!,
    headless : process.env.HEADLESS!,
    browser : process.env.BROWSER!,
    env : process.env.TEST_ENV!,
    video: process.env.RECORD_VIDEO!
}
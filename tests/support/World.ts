// 4. Enhanced World Constructor - tests/support/World.ts
import { setWorldConstructor, World} from '@cucumber/cucumber';
import type { IWorldOptions } from '@cucumber/cucumber';
import playwright from 'playwright';

export interface CustomWorldOptions extends IWorldOptions{
  browser?: string;
}

export class CustomWorld extends World {
  public browser!: playwright.Browser;
  public context!: playwright.BrowserContext;
  public page!: playwright.Page;
  public locator!: playwright.Locator;
  public featureName!: string;
  public testName!: string;
  public testStepName!: string;

  constructor(options: CustomWorldOptions) {
    super(options);
  }

  async init(browserName: string = 'chromium'): Promise<void> {
    // Launch browser based on parameter
    switch (browserName.toLowerCase()) {
      case 'firefox':
        this.browser = await playwright.firefox.launch({ 
          headless: process.env.HEADLESS === 'true',
          slowMo: 100 
        });
        break;
      case 'webkit':
        this.browser = await playwright.webkit.launch({ 
          headless: process.env.HEADLESS === 'true',
          slowMo: 100 
        });
        break;
      default:
        this.browser = await playwright.chromium.launch({ 
          headless: process.env.HEADLESS === 'true',
          slowMo: 100 
        });
    }

    this.context = await this.browser.newContext({
      viewport: { width: 1280, height: 720 },
      recordVideo: process.env.RECORD_VIDEO === 'true' ? {
        dir: './test-output/reports/videos/',
        size: { width: 1280, height: 720 }
      } : undefined
    });

    this.page = await this.context.newPage();
    
    // Enable console logging
    this.page.on('console', (msg) => {
      console.log(`Browser Console [${msg.type()}]: ${msg.text()}`);
    });
  }

  async cleanup(): Promise<void> {
    await this.page?.close();
    await this.context?.close();
    await this.browser?.close();
  }

  async takeScreenshot(name: string): Promise<Buffer> {
    const screenshot = await this.page.screenshot({
      path: `./test-output/screenshots/${name}-${Date.now()}.png`,
      type: 'png'
    });
    return screenshot;
  }

  async takeFullPageScreenshot(name: string): Promise<Buffer> {
    const screenshot = await this.page.screenshot({
      path: `./test-output/screenshots/${name}-${Date.now()}.png`,
      fullPage: true,
      type: 'png'
    });
    return screenshot;
  }
}

setWorldConstructor(CustomWorld);
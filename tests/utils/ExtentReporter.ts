import * as fs from 'fs';
import * as path from 'path';
import { promisify } from 'util';
const sleep = promisify(setTimeout);

export class ExtentReporter {
  
  private static ensureDirectoryExists(dirPath: string): void {
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
  }

  // private static async waitForFile(filePath: string, maxWaitTime = 15000): Promise<boolean> {
  //   const startTime = Date.now();
    
  //   while (Date.now() - startTime < maxWaitTime) {
  //     if (fs.existsSync(filePath)) {
  //       try {
  //         const content = fs.readFileSync(filePath, 'utf8');
  //         if (content.trim().length > 0) {
  //           JSON.parse(content);
  //           return true;
  //         }
  //       } catch (e) {
  //         // Continue waiting
  //       }
  //     }
  //     await sleep(1000);
  //   }
  //   return false;
  // }
  
  static async generateReportSummary(): Promise<void> {
    const jsonFilePath = './test-output/reports/cucumber-report.json';
    const htmlReportPath = './test-output/reports/cucumber-report.html';
    
    this.ensureDirectoryExists('./test-output/reports');
    this.ensureDirectoryExists('./test-output/screenshots');

    console.log('📊 Using Cucumber built-in HTML formatter');
    console.log('📁 HTML Report location:', path.resolve(htmlReportPath));

    await sleep(5000);
    
    // Optional: Add some custom summary logging
    if ( fs.existsSync(jsonFilePath)) {
      try {
        // const content = fs.readFileSync(jsonFilePath, 'utf8');
        const buffer = fs.readFileSync(jsonFilePath);
        console.log(`'📈 buffer: ${buffer.toString()}`); 
        // const reportData = JSON.parse(content);
        
        // const totalScenarios = reportData.length;
        // const passedScenarios = reportData.filter((item: any) => 
        //   item.elements?.every((element: any) => 
        //     element.steps?.every((step: any) => step.result?.status === 'passed')
        //   )
        // ).length;
        
        // console.log('📈 Test Summary:');
        // console.log(`   Total Scenarios: ${totalScenarios}`);
        // console.log(`   Passed: ${passedScenarios}`);
        // console.log(`   Failed: ${totalScenarios - passedScenarios}`);
        // console.log(`   Success Rate: ${((passedScenarios / totalScenarios) * 100).toFixed(2)}%`);
        
      } catch (error) {
        console.log('📋 Could not generate detailed summary (JSON parsing failed)');
      }
    }
  }

  // Helper to validate JSON file
  static validateJsonFile(): boolean {
    const jsonFilePath = './test-output/reports/cucumber-report.json';
    
    if (!fs.existsSync(jsonFilePath)) {
      console.error('❌ JSON report file does not exist');
      return false;
    }

    try {
      const content = fs.readFileSync(jsonFilePath, 'utf8');
      if (content.trim() === '') {
        console.error('❌ JSON report file is empty');
        return false;
      }
      
      JSON.parse(content);
      console.log('✅ JSON report file is valid');
      return true;
      
    } catch (error) {
      console.error('❌ JSON report file is invalid:', error.message);
      return false;
    }
  }
}
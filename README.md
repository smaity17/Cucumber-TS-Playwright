## Installation

To install Cucumber, run:

```bash
npm install @cucumber/cucumber
```

To use Typescript with Cucumber.js, **tsx** is needed to run Typescript files directly, to install ts-node and typescript as dev dependencies, run:

```bash
bash npm install --save-dev tsx typescript
```
For logging purpose **pino** is used, to install it run:

```bash
$ npm install pino
```

install dotenv package run:

```bash
$ npm install dotenv --save-dev
```

## Running Guidance

To run any command (which are usually big) you can save it inside of script block under **pakage.json**. Below is a sample run command:

```bash
npm run webTests
```

Additionally **Cucumber.js** can be used to support running cucumber tests, it can store necessary option to run a Cucumber test and we can simply run below command without including the options each time:

```bash
npx cucumber-js
```

## References
[Cucumber-js documentation](https://github.com/cucumber/cucumber-js).
[Playwright documentation](https://playwright.dev/docs/intro).
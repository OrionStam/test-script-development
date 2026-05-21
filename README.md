## Project 
This an automation project that implements testing on ui and api cases. 
This branch uses authenticated API implementation.To run create a free account to https://restful-api.dev/ and inser authentication in .env file or run 1 step of How tests run


## Project Structure

- **features/** - Test scenarios
  - `ui/` -  UI tests 
  - `api/`- API tests 
- **src/pages/** - Page Objects for UI
- **src/api/** - API  objects
- **src/steps/** - Step definitions
  - `ui/` - UI steps 
  - `api/` - API steps 
- **src/support/** -  Shared code
  - `hooks.ts` - Before after hooks 
  - `world.ts` - Shared context 
  - `config.ts` - Environment variables
  - `helpers.ts` - Help functions 
- **reports/** - Generated test reports (HTML, JSON, screenshots). When tests with report run this is created always with latest report run data
- **reports/api-responses/** - All responses from the last test run are saved here

## Installation
  - `npm install` - Install all dependencies on local 
  


## How tests run
  - `npm run set:api-key {x-api-key}` - This inserts given key in .env. Can be done manually and skip this 
  - `npx cucumber-js --tags "@tag_to_use"` - Run test with specific tag
  - `npm run test` - Run all tests api and ui
  - `npm run test:with-report` - Run all test api and ui and create a report found in reports\html\index.html
  -  package.json has additional sciprts to use for run

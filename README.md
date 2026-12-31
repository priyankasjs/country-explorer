# Country Explorer – ITEC 345 Midterm Project

Country Explorer is a standalone Angular application that retrieves live country information from the public [REST Countries API](https://restcountries.com/). It demonstrates Angular components, TypeScript interfaces, routing, data binding, dependency injection, HttpClient, RxJS Observables, reactive forms, validation, error handling, testing, and local storage.

## Features
- Loads country records from the REST Countries API (not hardcoded response data).
- Search countries by common name and filter by region.
- Open a country detail page with capital, population, region, languages, currencies and time zones.
- Save/remove favourite countries; favourites persist in browser local storage.
- Contact form with required, minimum-length and email-format validation. **The form is local demonstration functionality and does not send data to a server.**
- Loading, network/API error and empty-search states.
- Responsive layout and Angular routes.

## Requirements
- Node.js 20.19+ (or a compatible Node 22 LTS release).
- npm (installed with Node.js).
- Google Chrome for the supplied headless Karma test configuration.

## Run locally
1. Download and extract the project ZIP.
2. Open the extracted `country-explorer` folder in VS Code.
3. Open **Terminal → New Terminal** in VS Code. Confirm the terminal is in the folder containing `package.json`.
4. Run `npm install`.
5. Run `npm start`.
6. Open `http://localhost:4200` if it does not open automatically.

## Build
Run `npm run build`. The production output is created under `dist/country-explorer/browser`.

## Tests
Run `npm test`. The test suite includes application-shell component checks, API service success and network-error tests, and reactive form validation tests. The test command uses ChromeHeadless; install Google Chrome if it is not already available. If your environment cannot launch ChromeHeadless, configure an installed browser before claiming the tests passed.

## API
Base URL: `https://restcountries.com/v3.1`
- All countries: `/all?fields=...`
- Country by alpha code: `/alpha/{code}?fields=...`

No API key is required. API availability and rate limits are controlled by the external provider.

## Deployment (Netlify)
1. Push the project to a GitHub repository (see `docs/GITHUB_AND_DEPLOYMENT.md`).
2. In Netlify, choose **Add new site → Import an existing project** and connect GitHub.
3. Select this repository.
4. Build command: `npm run build`.
5. Publish directory: `dist/country-explorer/browser`.
6. Deploy and test the public URL. Add the redirect rule described in `public/_redirects` so Angular routes work on refresh.

## Project structure
```text
src/app/
  core/                  API and favourites services
  models/                TypeScript country interfaces
  pages/                 Home, country detail, favourites, contact, about
  app.component.ts       Shared header, navigation and footer
  app.config.ts          HttpClient and router providers
  app.routes.ts          Application routes
src/styles.css           Global responsive styling
src/app/**/*.spec.ts     Unit tests
docs/                    Scrum, technical explanation, deployment and demo notes
```

## Academic integrity and demonstration
This project is a learning implementation. Review the code, run the application and tests, and make sure you can explain the sections in `docs/TECHNICAL_EXPLANATION.md` and `docs/DEMONSTRATION_GUIDE.md`. Replace any reflection statements with your own genuine experience. Do not claim that a test, commit, deployment, or screenshot exists until you have actually completed it.

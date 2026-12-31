# Country Explorer – ITEC 345 Midterm Project

## Project Overview

Country Explorer is an Angular web application that allows users to explore information about countries around the world. The application retrieves country information from the public Countries.dev API and displays it in an organized and interactive interface.

The project was developed using Angular, TypeScript, HTML and CSS.

## Features

- Displays country information retrieved from a public API.
- Searches for countries by name.
- Filters countries by geographical region.
- Displays individual country details.
- Allows users to add and remove favourite countries.
- Stores favourite countries using browser local storage.
- Includes a contact form with validation.
- Displays loading indicators and error messages.
- Provides navigation between application pages.

## Technologies Used

- Angular
- TypeScript
- HTML5
- CSS3
- REST API
- Angular HttpClient
- RxJS Observables
- Angular Router
- Reactive Forms
- Jasmine and Karma
- Git and GitHub
- Netlify

## API Information

The application uses:

https://countries.dev

The API service retrieves country information through HTTP GET requests. The application processes the returned information and converts it into the data structure used by the Angular components.

No API key is required by the current implementation.

## Running the Project Locally

1. Install Node.js and npm.
2. Download or clone this repository.
3. Open the project folder in Visual Studio Code.
4. Open the terminal.
5. Install the dependencies:

   `npm install`

6. Start the application:

   `npm start`

7. Open the application at:

   `http://localhost:4200`

## Running the Tests

Run:

`npm test`

The project uses Angular testing utilities, Jasmine and Karma.

The test run completed successfully with six tests passing.

## Building the Application

Run:

`npm run build`

The production build is generated in:

`dist/country-explorer/browser`

## Deployment

The application is deployed using Netlify.

Live application:
https://country-explorer-mgbs.netlify.app/

GitHub repository:
https://github.com/priyankasjs/country-explorer

## Project Structure

- `src/app/core/` – API and favourites services.
- `src/app/models/` – TypeScript interfaces and data models.
- `src/app/pages/home/` – Main country browsing page.
- `src/app/pages/country-detail/` – Individual country details.
- `src/app/pages/favorites/` – Favourite countries.
- `src/app/pages/contact/` – Contact form and validation.
- `src/app/pages/about/` – About page.
- `src/app/app.component.ts` – Main application layout.
- `src/app/app.routes.ts` – Application routing.
- `src/app/app.config.ts` – Application providers.
- `docs/` – Project documentation.

## Contact Form Notice

The contact form demonstrates client-side validation. It displays a success message when valid information is submitted, but it does not send the message to an external server.

## Author

Priyanka Jagdipsingh

ITEC 345 – Web Server-Side Programming
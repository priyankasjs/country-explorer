# Scrum Record – Country Explorer

**Project:** Country Explorer  
**Course:** ITEC 345 – Web Server-Side Programming  
**Development Approach:** Individual project using Scrum principles  
**Developer:** Priyanka Jagdipsingh

## 1. Product Goal

The goal of this project was to develop an Angular application that retrieves country information from a public API and allows users to browse, search, filter and save country information.

The application also includes a contact form, input validation, error handling, automated tests and online deployment.

## 2. Product Backlog

| ID | User Story | Priority | Status |
|---|---|---|---|
| PB1 | As a visitor, I want to view countries so I can explore country information. | High | Completed |
| PB2 | As a visitor, I want to search for countries by name. | High | Completed |
| PB3 | As a visitor, I want to filter countries by region. | High | Completed |
| PB4 | As a visitor, I want to view individual country details. | High | Completed |
| PB5 | As a visitor, I want to save favourite countries. | Medium | Completed |
| PB6 | As a visitor, I want to use a contact form. | Medium | Completed |
| PB7 | As a visitor, I want to receive feedback when errors occur. | High | Implemented |
| PB8 | As a developer, I want to test the application. | High | Completed |
| PB9 | As a lecturer, I want project documentation. | High | Completed |
| PB10 | As a visitor, I want to access the application online. | High | Deployed |

## 3. Sprint Backlog

The project was organized into one main development sprint.

| Task | Description | Status |
|---|---|---|
| S1 | Set up the Angular project and application structure. | Completed |
| S2 | Create the country data model and API service. | Completed |
| S3 | Retrieve and display country information. | Completed |
| S4 | Implement country search and region filtering. | Completed |
| S5 | Create individual country detail pages. | Completed |
| S6 | Implement the favourites feature. | Completed |
| S7 | Create the contact form and validation. | Completed |
| S8 | Implement loading and error feedback. | Completed |
| S9 | Create and run automated tests. | Completed |
| S10 | Upload the project to GitHub. | Completed |
| S11 | Deploy the application using Netlify. | Completed |
| S12 | Prepare project documentation. | Completed |

## 4. User Stories and Task Breakdown

### Country Browsing
As a visitor, I want to view a list of countries so that I can explore information about different places.

Tasks:
- Connect the application to the public API.
- Retrieve country information.
- Display country names and flags.
- Display relevant country information.

### Search and Filtering
As a visitor, I want to search and filter countries so that I can find specific information more easily.

Tasks:
- Create a search input.
- Bind the search input to the component.
- Add a region selection control.
- Filter the country list according to the selected values.

### Country Details
As a visitor, I want to open a country profile so that I can view more information.

Tasks:
- Configure Angular routes.
- Pass the country code through the route.
- Retrieve the selected country.
- Display its information.

### Favourites
As a visitor, I want to save favourite countries so that I can access them later.

Tasks:
- Create a favourites service.
- Add and remove countries from favourites.
- Store favourite information in local storage.
- Display saved favourites.

### Contact Form
As a visitor, I want to submit information through a contact form.

Tasks:
- Create the reactive form.
- Add required-field validation.
- Validate email format.
- Display validation messages.
- Display a success message for valid submissions.

The form provides local demonstration functionality and does not send information to a backend server.

## 5. Sprint Progress

The project progressed from the initial Angular setup to API integration, application functionality, testing and deployment.

The API integration required troubleshooting because the original API request encountered a browser access issue. The service was adjusted to use the Countries.dev API, after which country information loaded successfully.

The testing configuration also required troubleshooting before the tests could run successfully.

The final test run completed with six successful tests.

The application was uploaded to GitHub and deployed through Netlify.

## 6. Completed Features

The completed application includes:

- Country information retrieved from a public API.
- Country search functionality.
- Region filtering.
- Individual country detail pages.
- Favourite country management.
- Local storage for favourites.
- Contact form with validation.
- Loading and error messages.
- Angular routing and navigation.
- Automated tests.
- GitHub source code repository.
- Netlify deployment.

## 7. Sprint Review

At the end of development, the application was reviewed by running it locally and checking the main features.

The automated test command was executed and returned six successful tests.

The source code was committed to GitHub and the application was deployed through Netlify.

## 8. Sprint Retrospective

### What went well?

The project successfully integrated a public API and displayed country information dynamically. Angular components and services helped organize the application into manageable sections. GitHub also provided a way to maintain the project source code.

### What was difficult?

One challenge was resolving the API access problem. Another challenge was configuring the testing environment so that the Angular tests could execute correctly.

### What could be improved?

The application could be improved by adding more detailed country information, additional search options and a backend service for processing contact form submissions.

## 9. Project Links

GitHub: https://github.com/priyankasjs/country-explorer

Live application: https://country-explorer-mgbs.netlify.app/
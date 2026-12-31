# Scrum Record – Country Explorer

**Project:** Country Explorer | **Course:** ITEC 345 | **Approach:** One individual development project organised into a short sprint.

> This is a proposed planning record. Update dates, progress and completion status to match the work you actually performed. Do not present planned tasks as completed evidence.

## Product goal
Build a responsive Angular application that retrieves country data from a public REST API and allows users to search, filter, view details and save favourites, with a validated form, error handling, tests and documentation.

## Product backlog
| ID | User story | Priority | Acceptance criteria |
|---|---|---|---|
| PB1 | As a visitor, I want to see countries so I can explore country information. | High | API list loads and cards display country facts. |
| PB2 | As a visitor, I want to search by name. | High | Matching countries appear as the search changes. |
| PB3 | As a visitor, I want to filter by region. | High | Only countries in the selected region appear. |
| PB4 | As a visitor, I want to open a country profile. | High | Details page shows country facts for selected code. |
| PB5 | As a visitor, I want to save favourites. | Medium | Favourites can be added/removed and persist in local storage. |
| PB6 | As a visitor, I want to submit a contact form. | Medium | Required fields and formats are validated; success feedback appears for valid local submission. |
| PB7 | As a visitor, I want useful feedback if data cannot load. | High | Loading, error and empty states are displayed. |
| PB8 | As a developer, I want automated tests. | High | Component, service, validation and failure tests are present and run. |
| PB9 | As a lecturer, I want project documentation. | High | README, technical explanation, Scrum record and demonstration notes are included. |
| PB10 | As a visitor, I want the app available online. | High | Deployed URL loads and Angular routes work after refresh. |

## Sprint backlog and task breakdown
| Task | Related story | Planned work | Status (update honestly) |
|---|---|---|---|
| S1 | PB1 | Create Angular project and application shell. | To verify |
| S2 | PB1, PB7 | Create Country interface and API service. | To verify |
| S3 | PB1, PB2, PB3 | Build country grid, search and region filter. | To verify |
| S4 | PB4 | Build country detail route and page. | To verify |
| S5 | PB5 | Implement favourites and local storage. | To verify |
| S6 | PB6 | Build reactive contact form and validators. | To verify |
| S7 | PB7 | Add loading, empty and error feedback. | To verify |
| S8 | PB8 | Write and run automated tests. | To verify |
| S9 | PB9 | Complete README and technical documentation. | To verify |
| S10 | PB10 | Push to GitHub and deploy to Netlify. | To verify |

## User stories and task details
- **Country browsing:** As a visitor, I want to browse a country list. Tasks: call the API, type the response, render cards, and show loading/error/empty states.
- **Search and filter:** As a visitor, I want to narrow results. Tasks: bind the search input and region selector, filter the loaded data, and allow filters to be cleared.
- **Country details:** As a visitor, I want a dedicated profile. Tasks: read the route parameter, request the selected country, and display optional fields safely.
- **Favourites:** As a visitor, I want to keep a list. Tasks: toggle a country, persist the list in local storage, and display saved items.
- **Contact form:** As a visitor, I want to send a question. Tasks: create reactive controls, add validators, show errors and show a local success message. The current implementation does not send data to a server.

## Sprint progress / review
At the end of development, record the actual date and mark each task as Done, In progress or Not completed. Demonstrate the country list, search, region filter, details, favourites, form validation and API error state. Record any issues that remain.

## Retrospective prompts
- What went well? [Add your genuine observations.]
- What was difficult? [Add actual issues and fixes.]
- What would you improve next? [Add a realistic improvement.]

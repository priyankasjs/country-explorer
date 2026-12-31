# Demonstration guide

Use this as a practice checklist. Only describe a feature as working after you have tested it.

## Suggested 5–7 minute walkthrough
1. Start the application with `npm start` and open the local URL.
2. Explain that the home page requests country records from the REST Countries API through `CountryApiService`.
3. Point out the loading indicator, then show the country cards.
4. Search for a country by name and show that the list changes.
5. Select a region and explain the filtering condition.
6. Open a country card and point out the route parameter and country detail request.
7. Save a country as a favourite, open Favourites, then remove it. Explain local storage.
8. Open Contact. Submit the empty form to show validation messages. Enter valid details and show the local confirmation. Be clear that no backend receives the message.
9. Explain the service's `HttpClient` GET request, Observable subscription and `catchError` error handling.
10. Explain one component test and one API service test. Show actual test results if they have passed.

## Likely lecturer questions
- **What is an Observable?** An RxJS object that can deliver values asynchronously; HttpClient returns an Observable for an HTTP request.
- **What does subscribe do?** It starts listening to the Observable and lets the component handle the response or error.
- **Why use a service?** It separates API/data access from page presentation and can be reused and tested.
- **What is dependency injection?** Angular supplies a class with the dependencies it needs.
- **What is an interface?** A TypeScript description of an object's expected structure.
- **What is the difference between client-side and server-side validation?** Browser-side checks improve immediate feedback; server-side checks must validate data at the backend because browser checks can be bypassed.
- **Does the contact form send an email?** No. It is a local validation demonstration because this project has no backend submission endpoint.
- **What happens if the API is unavailable?** The service maps the failure to a readable error; the page shows it instead of a blank country list.

## Evidence screenshots to capture yourself
- Home page after API data loads.
- Search results after entering a country name.
- Region filter selected.
- Country detail page.
- Favourites page with at least one saved country.
- Contact form with validation errors.
- Contact form valid local success message.
- Actual successful `npm test` output.
- Successful Netlify deployment and public application URL.
- GitHub repository showing source and documentation.

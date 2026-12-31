# Country Explorer – Technical Explanation (ITEC 345)

> Read this document alongside the source files. It describes the implementation in this project. Confirm that the application and tests run in your own environment before submission.

## Question 1 – Angular Architecture

The application uses Angular's standalone-component architecture. `src/main.ts` starts the application with `bootstrapApplication(AppComponent, appConfig)`. `app.config.ts` registers the router and HttpClient providers. `app.routes.ts` maps the root URL to `HomeComponent`, `/country/:code` to `CountryDetailComponent`, `/favorites` to `FavoritesComponent`, `/contact` to `ContactComponent`, and `/about` to `AboutComponent`.

`AppComponent` is the application shell. It displays the shared header, navigation, favourite count, router outlet and footer. `HomeComponent` loads and filters the country list. `CountryDetailComponent` loads one country using its three-letter code. `FavoritesComponent` displays saved countries. `ContactComponent` contains the reactive form. `AboutComponent` explains the application.

The API logic is placed in `CountryApiService` so that HTTP requests and error translation are not mixed into page presentation code. Angular dependency injection supplies the service when a component calls `inject(CountryApiService)`. The service is registered with `providedIn: 'root'`, making one application-wide instance available. Routing changes the displayed page through `router-outlet` without requiring a full browser page reload.

## Question 2 – TypeScript

`src/app/models/country.model.ts` defines interfaces such as `Country`, `CountryName`, `CountryFlag` and `Currency`. An interface describes the expected shape of an object. The `Country` interface documents fields returned by the REST Countries API and gives the application compile-time type checking and editor assistance.

Without appropriate types, misspelled property names and assumptions about values may be harder to detect. TypeScript types do not validate the external server at runtime, so the service also checks that the response is an array. API data can still change or contain missing optional values; the template therefore uses optional chaining and fallback text.

## Question 3 – Data Binding

Examples in `home.component.ts`:
- Interpolation: `{{ country.name.common }}` displays a component value as text.
- Property binding: `[src]="country.flags.svg || country.flags.png"` assigns a component value to the image source property.
- Event binding: `(click)="favorites.toggle(country)"` calls a component/service method after a click.
- Two-way binding: `[(ngModel)]="searchTerm"` keeps the search input and component property synchronised. `FormsModule` is imported for this feature.

The component owns the data and state. Angular updates the template when the bound values change, and user events call methods that update component state.

## Question 4 – API Integration

`CountryApiService` uses Angular's `HttpClient`, injected by Angular and provided in `app.config.ts` using `provideHttpClient()`. `getAllCountries()` sends an HTTP GET request to the REST Countries `/all` endpoint. `getCountryByCode()` sends a GET request to `/alpha/{code}`. GET requests ask a server to return a resource without submitting a new resource.

Requests are asynchronous because network response time is unpredictable. Angular HttpClient returns an RxJS `Observable`; an Observable represents a stream that can deliver a value, an error, or completion over time. The page subscribes to the Observable and updates its signals in the `next` and `error` callbacks. The loading signal is set to true before the request and false after a response or error. The template then renders the returned country information dynamically.

## Question 5 – Services and Dependency Injection

`CountryApiService` centralises API URLs, request parameters, response checks and error messages. Putting all API code inside a component would mix data access with display logic and make reuse and testing more difficult. The service is marked `providedIn: 'root'` and is injected with Angular's `inject()` function. Dependency injection means Angular creates and supplies required dependencies rather than the component constructing them manually. Separating responsibilities makes code easier to maintain, reuse and unit test.

## Question 6 – Forms and Validation

`ContactComponent` uses a reactive form created with `FormBuilder` and `ReactiveFormsModule`. The controls are `fullName`, `email`, `topic` and `message`. Validators require a name, topic and message, require at least two name characters and ten message characters, and check the email format with `Validators.email`.

The form values are accessed through `contactForm.controls`. `showError()` checks whether a control is invalid and has been touched or the user has attempted submission. The template displays a meaningful message beside an invalid field. `submit()` marks controls as touched and stops if the form is invalid. If valid, it shows a local success message and resets the form. This is a local demonstration feature; it does not transmit or persist an enquiry.

Client-side validation gives immediate feedback in the browser and improves usability, but it can be bypassed. Server-side validation checks submitted data on the server and is necessary when data is sent to or stored by a backend. This project has no backend form endpoint, so it demonstrates client-side validation only.

## Question 7 – Error Handling

The API service uses RxJS `catchError()` to convert request failures into readable errors. An `HttpErrorResponse` with status zero is treated as a network/connectivity failure; status 404 means the resource was not found; other HTTP statuses receive a general service error. The service also checks for an unexpected response shape. Page components subscribe with an `error` callback and store the message in an error signal. The template displays the message and a retry action where appropriate.

Error handling matters because asynchronous requests can fail after the page has rendered. Without explicit handling, users may see a blank area or have no indication of what happened.

## Question 8 – Testing

Unit tests check small parts of an application independently. `country-api.service.spec.ts` uses Angular's `provideHttpClientTesting()` and `HttpTestingController` to intercept HTTP requests. It checks a successful country-list response and a simulated network failure. `contact.component.spec.ts` checks that an empty form is invalid, valid data can be submitted, and an invalid email is rejected. `app.component.spec.ts` checks that the application shell and navigation render.

A successful-outcome test checks expected behaviour when valid data is returned or entered. An unsuccessful-outcome test checks that the application responds safely to invalid data or a failed request. Run `npm test` and retain a screenshot of the actual test output as evidence. Do not report tests as passed unless they have run successfully.

## Question 9 – Git and Scrum

Git records changes to project files and supports recovery and collaboration. A commit is a saved snapshot of staged changes. A good commit message is short, specific and describes the change, for example `Add country search and region filter`. The product backlog is the ordered list of desired product features. The sprint backlog is the subset selected for a sprint, with tasks needed to complete it. Scrum provides a simple way to divide the work into small deliverables, track progress and review completed features. See `SCRUM_RECORD.md` for the proposed backlog and sprint record. Update its status honestly to reflect the work actually completed.

## Question 10 – Code Walkthrough and Reflection

### A. Component: `HomeComponent`
1. `@Component(...)` tells Angular that the class is a component and identifies its selector, standalone imports and template.
2. `inject(CountryApiService)` obtains the API service through dependency injection.
3. `signal<Country[]>([])` creates reactive state for the returned countries.
4. `loading` and `error` signals represent request status and feedback.
5. `computed(...)` derives the visible list from the full country list, search term and selected region.
6. `ngOnInit()` calls `loadCountries()` when the component is initialised.
7. `loadCountries()` sets loading state, clears the old error and subscribes to the API Observable.
8. The `next` callback stores the returned countries and ends loading. The `error` callback stores a readable message and ends loading.
9. The template uses `@if` to show loading, error, empty-result or country-grid states. `@for` repeats a card for each country.
10. `[(ngModel)]` binds the search and region controls. Removing the bindings would stop user input from updating the filters.

### B. API service: `CountryApiService`
1. `@Injectable({ providedIn: 'root' })` makes the service injectable throughout the application.
2. `inject(HttpClient)` obtains Angular's HTTP client.
3. `baseUrl` stores the API root in one place.
4. `HttpParams` adds a `fields` query parameter so the API returns only the fields used by the application.
5. `http.get<Country[]>(...)` performs a GET request and declares the expected response type.
6. `map(...)` checks that the returned value is an array; an unexpected shape becomes an error.
7. `catchError(...)` routes request or mapping errors through the service's error handler.
8. `handleError(...)` translates network and HTTP failures into messages the UI can display. Without this handling, users would receive less useful feedback.

### C. Form: `ContactComponent`
1. `FormBuilder` is injected to create the form group.
2. `nonNullable.group(...)` creates named controls whose values are strings rather than nullable strings.
3. Validators define the minimum acceptable values and formats.
4. `[formGroup]` connects the HTML form to the reactive form model.
5. `formControlName` connects each input to its matching control.
6. `showError(...)` prevents error text from appearing before the user interacts with a field or attempts submission.
7. `(ngSubmit)="submit()"` invokes the submit method.
8. `markAllAsTouched()` exposes validation messages when a user tries to submit invalid information.
9. The `invalid` check prevents invalid submissions. If removed, the success path could run with invalid values.
10. Valid data displays a local confirmation and the form is reset. No backend submission occurs.

### Reflection – complete in your own words

The assignment asks for two genuine challenges and how they were resolved. Do not claim experiences that did not happen. After you run the project, replace the prompts below with your actual experience:

- Challenge 1: [Describe a real issue you encountered, the error or symptom, and the steps you took to fix it.]
- Challenge 2: [Describe another real issue, how you investigated it, and what you learned.]
- What I learned: [Explain which Angular concept you understand better after completing and testing the project.]

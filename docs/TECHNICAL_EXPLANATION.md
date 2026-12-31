# Country Explorer – Technical Explanation
## ITEC 345 – Web Server-Side Programming

**Student:** Priyanka Jagdipsingh  
**Project:** Country Explorer

---

## Question 1 – Angular Architecture

Country Explorer was developed using Angular's standalone component architecture. The application is separated into components, services, models and routing files. This structure makes the application easier to organize and maintain.

The main application files include `main.ts`, `app.config.ts`, `app.routes.ts` and `app.component.ts`.

The `main.ts` file starts the Angular application using `bootstrapApplication()`. The `app.config.ts` file provides the application's router and HTTP functionality. The `app.routes.ts` file defines the different pages users can access.

The application contains several components:

- **AppComponent:** Provides the main application layout, including shared navigation and the router outlet.
- **HomeComponent:** Displays the country list and provides search and region filtering.
- **CountryDetailComponent:** Displays additional information about a selected country.
- **FavoritesComponent:** Displays countries saved by the user.
- **ContactComponent:** Contains the contact form and its validation.
- **AboutComponent:** Provides information about the application.

The API functionality is separated into `CountryApiService`. This prevents HTTP requests from being placed directly inside the page components.

Angular dependency injection allows the application to receive services when they are required. The API service uses `providedIn: 'root'`, which makes it available throughout the application.

Angular routing allows users to navigate between pages without reloading the entire website.

## Question 2 – TypeScript

TypeScript is used throughout the application to define the structure and types of data.

The file `src/app/models/country.model.ts` contains interfaces such as `Country`, `CountryName` and `Currency`.

An interface is a description of the properties an object is expected to contain.

For example, the Country interface represents information such as the country's name, three-letter country code, capital, region, population, flags, languages and currencies.

I used interfaces because the application receives information from an external API. Having defined types makes it easier to access the correct properties and identify mistakes while writing code.

Without interfaces, it would be easier to make mistakes when accessing API information. For example, a property could be misspelled or treated as the wrong data type.

TypeScript also improves code readability and provides better assistance when working in Visual Studio Code.

## Question 3 – Data Binding

Data binding allows Angular components and their HTML templates to communicate.

The application uses interpolation, property binding, event binding and two-way binding.

### Interpolation

Interpolation displays information from the component inside the template.

An example from the home component is:

`{{ country.name.common }}`

This displays the common name of a country.

### Property Binding

Property binding allows a component value to be assigned to an HTML property.

An example is:

`[src]="country.flags.svg || country.flags.png"`

This assigns the country's flag image URL to the image element.

### Event Binding

Event binding allows the application to respond to user actions.

An example is:

`(click)="favorites.toggle(country)"`

When the user clicks the favourite button, the application calls the toggle method to add or remove the country from favourites.

### Two-Way Binding

Two-way binding keeps a component property and an input field synchronized.

An example is:

`[(ngModel)]="searchTerm"`

When the user types into the search field, the searchTerm property is updated. The component then uses that value to filter the country list.

These binding methods allow the application to respond dynamically to user interaction.

## Question 4 – API Integration

Country Explorer retrieves information from the public Countries.dev API.

The API service is located at:

`src/app/core/country-api.service.ts`

The service uses Angular's HttpClient to communicate with the API.

HttpClient is an Angular service that allows applications to send HTTP requests and receive responses from servers.

The application uses an HTTP GET request to retrieve country information.

The API base URL is:

`https://countries.dev`

The `getAllCountries()` method creates HTTP parameters to request the country fields needed by the application. It then sends a GET request to the `/countries` endpoint.

API requests are asynchronous because the application must wait for a response from an external server. The response may take time depending on the network and server.

HttpClient returns an Observable from RxJS. An Observable represents data that can arrive over time, including asynchronous responses.

The components subscribe to the Observable to receive the returned information. When the request succeeds, the country data is stored in the component and displayed in the template.

The application does not use hardcoded country records as a replacement for the API. The country information is retrieved from the external service.

## Question 5 – Services and Dependency Injection

The purpose of `CountryApiService` is to manage communication with the public API.

It handles HTTP requests, processes the returned country information and provides readable error messages.

Keeping API communication inside a service prevents components from becoming responsible for both retrieving data and displaying it.

The service can be reused by different components and can be tested separately.

The service uses:

`@Injectable({ providedIn: 'root' })`

This tells Angular that the service can be injected throughout the application.

The service also uses:

`private readonly http = inject(HttpClient);`

This obtains an instance of Angular's HttpClient through dependency injection.

Dependency injection is a feature that allows Angular to provide the objects and services a class needs instead of requiring the class to create them manually.

Separating responsibilities makes the application easier to maintain, reuse and test.

## Question 6 – Forms and Validation

The application contains a contact form in `ContactComponent`.

The form uses Angular Reactive Forms. Reactive Forms allow the form structure and validation rules to be defined in the TypeScript component.

The component imports `FormBuilder`, `ReactiveFormsModule` and `Validators`.

The form contains four controls:

- Full name
- Email address
- Topic
- Message

The form uses validators to check that required fields are completed.

The full name must contain at least two characters. The email address must follow a valid email format. The topic must be selected, and the message must contain at least ten characters.

The `showError()` method checks whether a control is invalid and whether the user has interacted with it or attempted to submit the form.

The form uses `[formGroup]="contactForm"` to connect the HTML form to the reactive form model.

Each input uses `formControlName` to connect it to the corresponding form control.

When the user submits the form, the `submit()` method checks whether the form is valid. If the form is invalid, all controls are marked as touched and the validation messages are displayed.

If the form is valid, a local success message is displayed and the form is reset.

The contact form is a local demonstration feature. It does not send information to a server.

Client-side validation takes place in the browser and provides immediate feedback to users. Server-side validation takes place on a backend server and checks submitted information before it is processed or stored. Server-side validation is important because users can bypass browser-side validation.

## Question 7 – Error Handling

Error handling is important because an external API request may fail.

The application uses RxJS `catchError()` inside `CountryApiService` to handle unsuccessful requests.

The service checks the type of error and provides a readable message.

For example:

- A status of zero indicates a network or connection problem.
- A status of 404 indicates that the requested resource could not be found.
- Other HTTP errors produce a general API error message.

The service also checks whether the API response is an array. If the response does not have the expected structure, an error is generated.

The components receive errors through the Observable's error callback and display an appropriate message.

The home page also provides a retry option when country information cannot be loaded.

This is important because users should receive useful feedback instead of seeing a blank page when an API request fails.

## Question 8 – Testing

Testing was performed using Angular testing utilities, Jasmine and Karma.

Unit testing checks individual parts of an application to determine whether they behave as expected.

The project includes component tests, service tests and form validation tests.

The `app.component.spec.ts` file checks that the main application component renders correctly.

The `country-api.service.spec.ts` file tests the API service. It uses `HttpTestingController` to simulate HTTP requests without depending on a live API response.

The service tests check:
- Whether the service requests country information.
- Whether returned country data is processed.
- Whether a simulated network failure produces a readable error.

The `contact.component.spec.ts` file tests the contact form, including invalid and valid form scenarios.

Testing successful outcomes checks that the application behaves correctly when valid information is provided.

Testing unsuccessful outcomes checks that the application handles invalid input or failed requests appropriately.

The test command used was:

`npm test`

The recorded test run completed with:

`TOTAL: 6 SUCCESS`

## Question 9 – Git and Scrum

Git was used for version control during the project.

Git allows changes to project files to be tracked. It also makes it possible to return to earlier versions of the application.

A commit is a saved snapshot of changes made to the project.

A meaningful commit message explains what was changed. For example:

`Initial commit - Country Explorer Angular application`

GitHub was used to host the project's source code online.

The repository is:

`https://github.com/priyankasjs/country-explorer`

The project was uploaded to the main branch using Git commands.

Scrum principles were used to organize the project into smaller tasks. The product backlog contains the features planned for the application, while the sprint backlog contains the tasks selected for development.

The work was divided into tasks such as setting up Angular, connecting the API, creating components, implementing search and filtering, building the form, testing and deployment.

This approach helped organize the work and track the progress of the application.

## Question 10 – Code Walkthrough and Reflection

### A. Angular Component – HomeComponent

File: `src/app/pages/home/home.component.ts`

**1. Imports**

The component imports Angular functionality such as `Component`, `OnInit`, `inject`, `signal` and `computed`.

These allow the component to manage its state and update the template when values change.

**2. FormsModule and RouterLink**

`FormsModule` provides support for two-way binding through `ngModel`.

`RouterLink` allows users to navigate to country detail pages.

**3. CountryApiService**

`private readonly api = inject(CountryApiService);`

This injects the API service so the component can retrieve country information.

**4. FavoritesService**

`readonly favorites = inject(FavoritesService);`

This provides access to the favourites functionality.

**5. Country signal**

`readonly countries = signal<Country[]>([]);`

This creates a reactive variable that stores the country information returned by the API.

**6. Loading and error signals**

The loading signal tracks whether country information is being retrieved.

The error signal stores an error message if the request fails.

**7. Search and region properties**

`searchTerm` stores the search text, while `selectedRegion` stores the currently selected region.

These values are used to filter the country list.

**8. Computed filtered country list**

`filteredCountries` uses `computed()` to produce the list of countries that match the search term and selected region.

The country names are also sorted alphabetically.

**9. ngOnInit()**

`ngOnInit()` calls `loadCountries()` when the component is initialized.

This ensures that country information is requested when the home page loads.

**10. loadCountries()**

The method sets the loading signal to true and clears any previous error.

It then subscribes to the API service.

When the request succeeds, the country information is stored in the countries signal.

When the request fails, the error message is stored and the loading state is stopped.

**11. clearFilters()**

This method resets the search field and region selection so the visitor can view the full country list again.

### B. API Service – CountryApiService

File: `src/app/core/country-api.service.ts`

**1. Injectable decorator**

`@Injectable({ providedIn: 'root' })`

This makes the service available through Angular dependency injection.

**2. HttpClient**

`private readonly http = inject(HttpClient);`

This obtains the HttpClient instance used to send HTTP requests.

**3. Base URL**

`private readonly baseUrl = 'https://countries.dev';`

This stores the API address in one place so it can be reused.

**4. getAllCountries()**

This method returns an Observable containing country information.

**5. HttpParams**

The method creates a query parameter called `fields`. This identifies the country information requested from the API.

**6. HTTP GET request**

`this.http.get<unknown>(`${this.baseUrl}/countries`, { params })`

This sends a GET request to retrieve the country records.

**7. Response validation**

`Array.isArray(response)`

This checks that the API response is an array before attempting to process it.

If the response is not an array, an error is generated.

**8. map()**

The `map()` operator processes the returned records using `convertCountry()`.

This converts the API response into the Country structure used by the application.

**9. catchError()**

The `catchError()` operator handles errors that occur during the request or response processing.

**10. handleError()**

The `handleError()` method converts technical errors into readable messages.

It distinguishes between network errors, missing resources and other HTTP errors.

### C. Contact Form – ContactComponent

File: `src/app/pages/contact/contact.component.ts`

**1. Form imports**

The component imports `FormBuilder`, `ReactiveFormsModule` and `Validators`.

These provide the functionality required to create and validate the contact form.

**2. FormBuilder injection**

`private readonly fb = inject(FormBuilder);`

This obtains the FormBuilder service through dependency injection.

**3. Form group**

`readonly contactForm = this.fb.nonNullable.group({...});`

This creates the reactive form and its controls.

**4. Validators**

The validators check required fields, minimum character lengths and email format.

They prevent users from submitting incomplete or incorrectly formatted information.

**5. showError()**

This method checks whether a form control is invalid and whether it has been touched or the user has attempted submission.

It controls when validation messages are displayed.

**6. submit()**

This method is called when the user submits the form.

It first records that submission has been attempted.

**7. Invalid form check**

`if (this.contactForm.invalid)`

This checks whether the form contains invalid information.

**8. markAllAsTouched()**

This marks all controls as touched so validation messages can be displayed.

**9. Valid submission**

If the form is valid, the user's name is stored for the confirmation message and the success state is updated.

**10. Form reset**

The form controls are reset after a successful local submission.

The form does not send information to a backend server.

### Challenges and Resolutions

**Challenge 1 – API connection problem**

During development, the original country API request caused a browser access problem. The application could not retrieve the information successfully.

I investigated the problem and changed the API service to use the Countries.dev endpoint. I updated the request and response conversion to work with the returned data structure. After this change, the country information loaded successfully.

**Challenge 2 – Testing configuration**

When I first ran the tests, the testing environment encountered configuration and TypeScript issues. Some tests also failed because the expected API endpoint in the test file did not match the endpoint used by the service.

I corrected the testing configuration, installed the required Jasmine type definitions and updated the service test expectations. I then restarted the TypeScript server and ran the tests again. The final recorded result was six successful tests.

### Conclusion

Developing Country Explorer helped me understand how Angular components, services, routing, data binding and TypeScript work together.

I also gained practical experience using HttpClient and Observables to retrieve external data, implementing reactive forms, handling errors, writing tests and deploying an Angular application.

The project showed me the importance of separating application responsibilities, testing code and keeping track of development changes using Git.
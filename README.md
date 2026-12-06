# Rwando – Discover Rwanda. Plan Your Journey.

## Project Description

**Rwando** is a Rwanda trip-planning web application built to help users discover destinations and activities, organize multi-day itineraries, manage their travel budgets, and complete simulated bookings.

Users can explore destinations across Rwanda, add activities to different itinerary days, rearrange their plans, track estimated expenses, customize their preferences, and submit a simulated booking.

The project demonstrates how different types of application state can be managed using React Context, Redux Toolkit, and TanStack Query.

## Student Information

- **Student Name:** Ruth WARANYIYERETSE
- **Course:** Advanced Frontend Web Development
- **Assignment:** Week 10 – Global State Management
- **Application Name:** Rwando
- **GitHub Repository:** https://github.com/Ruth19703/global-state
- **Live Application:** https://global-state-nine.vercel.app/


---

## Technologies Used

| Technology | Purpose |
|---|---|
| React 19 | Building the user interface |
| Vite | Development server and build tool |
| Tailwind CSS v4 | Responsive styling |
| Redux Toolkit | Managing global client state |
| React Redux | Connecting React components to Redux |
| React Context API | Managing authentication |
| TanStack Query | Fetching and caching destination data |
| Axios | Making HTTP requests |
| React Router | Application navigation |
| Font Awesome | Icons |
| Vitest | Unit testing |
| React Testing Library | Testing React components |

---

## Main Features

### 1. Browse Destinations

- Browse destinations and activities in Rwanda.
- View destination information in a responsive grid.
- Search destinations using a search field.
- Filter destinations by region and type.
- Display loading, error, and empty states.
- Fetch destination data using TanStack Query.

### 2. Itinerary Builder

- Create a multi-day travel itinerary.
- Add destinations and activities to itinerary days.
- Reorder activities using up and down controls.
- Move activities between days.
- Remove activities from the itinerary.
- Add notes to activities and days.
- Add and remove itinerary days.

### 3. Budget Management

- Set a total travel budget in Rwandan Francs (RWF).
- Calculate the estimated cost of selected activities.
- Display total spending and remaining budget.
- Show budget usage through a progress bar.
- Display a warning when spending exceeds the budget.
- Support RWF and USD currency display.

### 4. Booking and Checkout

The checkout process is divided into three steps:

1. **Traveller Details:** Enter the traveller's information.
2. **Review:** Review the booking information and estimated total.
3. **Confirmation:** Submit the booking and display the result.

The application uses a simulated booking API rather than a real payment service.

The simulated API includes:
- A delay between 500 and 1500 milliseconds.
- A 20% random failure possibility.
- A generated booking reference after a successful submission.

### 5. Authentication

Authentication is simulated using React Context.

Users can:
- Log in using their name and email.
- See their account information in the application header.
- Log out of the application.

Logging out also resets the relevant Redux itinerary and booking state.

### 6. Preferences

Users can customize:
- Light and dark themes.
- Currency display between RWF and USD.

The demonstration exchange rate is fixed at:

**1 USD = 1,400 RWF**

Preferences are stored in Redux and persisted locally.

---

## Application State Management Plan

The application uses different state management tools depending on the type and purpose of the data.

| State | State Type | Tool | Reason |
|---|---|---|---|
| Destination information | Server state | TanStack Query | Fetches, caches, and manages destination data |
| Destination search text | Local UI state | React useState | Only needed by the destination browsing interface |
| Destination region filter | URL state | React Router URL search parameters | Allows filters to be represented in the URL |
| Destination type filter | URL state | React Router URL search parameters | Keeps filtering state shareable through the URL |
| Itinerary days | Global client state | Redux Toolkit | Shared across itinerary, budget, and checkout features |
| Activities in each day | Global client state | Redux Toolkit | Supports adding, removing, moving, and reordering activities |
| Activity and day notes | Global client state | Redux Toolkit | Keeps itinerary information available across components |
| Total travel budget | Global client state | Redux Toolkit | Shared by the budget and itinerary features |
| Spent and remaining budget | Derived state | Memoized Redux selectors | Calculated from the budget and itinerary instead of stored separately |
| Booking details | Global client state | Redux Toolkit | Shared across the checkout steps |
| Booking status | Global client state | Redux Toolkit | Tracks idle, submitting, succeeded, and failed states |
| Booking reference | Global client state | Redux Toolkit | Displays the result of a successful booking |
| Authenticated user | Shared application state | React Context | Makes login information available throughout the application |
| Theme preference | Global client state | Redux Toolkit | Allows the theme to be shared across pages |
| Currency preference | Global client state | Redux Toolkit | Allows consistent currency display |
| Sidebar visibility | Local UI state | React useState | Only needed by the application layout |
| Modal visibility | Local UI state | React useState | Controls temporary interface interactions |
| Form input values | Local UI state | React useState | Keeps temporary form information close to the relevant component |
| Persisted itinerary, budget, and preferences | Persistent client state | localStorage and store subscription | Restores selected user data after refreshing |

### Why Different State Tools Were Chosen

- **Redux Toolkit** manages shared client-side data that multiple features need to access.
- **React Context** manages authentication because the authenticated user needs to be available throughout the application.
- **TanStack Query** manages server data because destination information is fetched and cached rather than manually stored in Redux.
- **Local state** manages temporary interface information that does not need to be shared.
- **URL state** represents destination filters so the selected filters can be reflected in the browser URL.

---

## Redux Architecture

The Redux store is configured in:

`src/app/store.js`

The application has four main Redux slices:

### 1. Itinerary Slice

**Location:** `src/features/itinerary/itinerarySlice.js`

Responsible for managing itinerary days and activities.

Main actions include:

- `dayAdded`
- `dayTitleUpdated`
- `dayRemoved`
- `dayNotesUpdated`
- `activityAdded`
- `activityRemoved`
- `activityNotesUpdated`
- `activityMovedToDay`
- `activityReordered`

Generated IDs are created through Redux Toolkit prepare callbacks.

The itinerary selectors are located in:

`src/features/itinerary/itinerarySelectors.js`

They provide itinerary days, activity lists, activity counts, and derived itinerary costs.

### 2. Budget Slice

**Location:** `src/features/budget/budgetSlice.js`

Responsible for managing the user's total travel budget.

Main actions include:

- `budgetUpdated`
- `budgetReset`

The budget selectors are located in:

`src/features/budget/budgetSelectors.js`

Memoized selectors calculate:

- Total spending.
- Remaining budget.
- Budget usage percentage.
- Whether the user is over budget.
- A combined budget summary.

The spent amount is derived from itinerary activities rather than stored as separate state.

### 3. Booking Slice

**Location:** `src/features/booking/bookingSlice.js`

Responsible for managing the booking process.

It tracks:
- Traveller details.
- Booking submission status.
- Booking reference.
- Booking errors.
- Booking confirmation information.

The asynchronous booking operation is implemented using `createAsyncThunk` in:

`src/features/booking/bookingThunks.js`

The booking selectors are located in:

`src/features/booking/bookingSelectors.js`

### 4. Preferences Slice

**Location:** `src/features/preferences/preferencesSlice.js`

Responsible for managing user preferences.

Main actions include:

- `themeChanged`
- `currencyChanged`
- `preferencesReset`

The preference selectors are located in:

`src/features/preferences/preferencesSelectors.js`

They provide the selected theme, currency, and combined preferences.

---

## Redux Data Flow: Adding an Activity to an Itinerary

When a user adds a destination to an itinerary, the following process takes place:

```mermaid
flowchart TD
    A[User selects a destination] --> B[DestinationCard component]
    B --> C[Dispatch activityAdded action]
    C --> D[Itinerary Redux slice]
    D --> E[Prepare callback generates activity ID]
    E --> F[Reducer updates the selected day]
    F --> G[Redux store updates]
    G --> H[Selectors calculate derived data]
    H --> I[React components receive updated state]
    I --> J[Itinerary and budget UI update]
    G --> K[Persistence subscription]
    K --> L[Save selected state to localStorage]
```

This approach keeps itinerary data in Redux and allows other features, such as the budget panel, to access derived information through selectors.

---

## Cross-Slice Communication

The application uses `extraReducers` to allow different Redux slices to respond to actions created elsewhere.

Examples include:

1. **Session ended:** When a user logs out, the itinerary, booking, budget, and preferences can respond to the session-ending action according to their reducer configuration.
2. **Booking fulfilled:** When a booking succeeds, the itinerary slice responds to the fulfilled booking action and clears the itinerary.

This keeps related state changes coordinated without placing all application logic in one slice.

---

## Checkout State Machine

The booking feature uses a state machine to represent the progress of a booking.

```mermaid
stateDiagram-v2
    [*] --> idle
    idle --> submitting: Confirm booking
    submitting --> succeeded: Booking successful
    submitting --> failed: Booking failed
    failed --> submitting: Retry booking
    succeeded --> [*]
```

| Status | Meaning |
|---|---|
| idle | No booking submission is currently taking place |
| submitting | The simulated booking request is being processed |
| succeeded | The booking was successful and a reference is generated |
| failed | The simulated booking request failed and the user can retry |

The booking request is handled by `createAsyncThunk`.

The slice responds to the thunk's pending, fulfilled, and rejected actions.

When the booking succeeds, the itinerary is cleared through an `extraReducers` reaction.

---

## Authentication with React Context

Authentication is managed separately from Redux using:

`src/context/AuthContext.jsx`

The application provides:

- `AuthProvider`
- `useAuth`

The custom hook provides access to the authentication context and throws an error if it is used outside the provider.

The context value is memoized to avoid unnecessary updates.

Authentication is intentionally not persisted when the browser is refreshed.

---

## Persistence Strategy

The persistence functionality is implemented in:

`src/app/persistence.js`

The application saves selected client-side state using localStorage.

The persisted information includes:

- Itinerary.
- Budget.
- Preferences.

The following information is not persisted:

- Authentication session.
- Booking status.
- Booking submission state.

This prevents temporary booking and authentication information from being restored as if it were a current session.

---

## Project Structure

```text
global-state/
│
├── public/
│   ├── data/
│   │   └── destinations.json
│   ├── favicon.svg
│   └── icons.svg
│
├── src/
│   ├── api/
│   │   ├── bookingApi.js
│   │   └── destinationsApi.js
│   │
│   ├── app/
│   │   ├── persistence.js
│   │   ├── queryClient.js
│   │   ├── sessionActions.js
│   │   └── store.js
│   │
│   ├── components/
│   │   ├── common/
│   │   └── layout/
│   │
│   ├── context/
│   │   └── AuthContext.jsx
│   │
│   ├── features/
│   │   ├── booking/
│   │   ├── budget/
│   │   ├── destinations/
│   │   ├── itinerary/
│   │   └── preferences/
│   │
│   ├── hooks/
│   │   └── useDestinations.js
│   │
│   ├── pages/
│   │
│   ├── tests/
│   │   ├── booking.test.js
│   │   ├── budget.test.js
│   │   ├── itinerary.test.js
│   │   ├── preferences.test.js
│   │   └── setup.js
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
└── vite.config.js
```

---

## Screenshots

Screenshots are included to demonstrate the application on different screen sizes and show important application states.

Place the screenshots in `docs/screenshots/` and use the following filenames.

### 1. Desktop Application

![Rwando desktop screenshot](docs/screenshots/desktop.png)

### 2. Mobile Application

![Rwando mobile screenshot](docs/screenshots/mobile.png)

### 3. Budget Exceeded

![Rwando over-budget screenshot](docs/screenshots/over-budget.png)

### 4. Successful Booking

![Rwando booking success screenshot](docs/screenshots/booking-success.png)

### 5. Failed Booking

![Rwando booking failure screenshot](docs/screenshots/booking-failure.png)

### 6. Redux DevTools

![Redux DevTools screenshot](docs/screenshots/redux-devtools.png)

---

## Context vs Redux: What I Learned

During this project, I learned that different types of application state need different management tools. React Context is useful for sharing information such as the authenticated user across components without passing props through many levels. Redux Toolkit is more suitable for complex global client state such as itineraries, budgets, bookings, and preferences. I learned how to create slices, define event-based actions, and use prepare callbacks to generate IDs. I also learned how `extraReducers` allows different slices to respond to shared actions and how `createSelector` helps calculate derived values efficiently. TanStack Query helped me understand that server data should be managed separately from client-side application state. Overall, this project improved my understanding of state architecture, predictable updates, persistence, and testing in React applications.

---

## Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Ruth19703/global-state.git
```

### 2. Open the project folder

```bash
cd global-state
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

---

## Running Tests

The project uses Vitest and React Testing Library.

Run the tests in watch mode:

```bash
npm test
```

Run all tests once:

```bash
npm run test:run
```

Build the application for production:

```bash
npm run build
```

Run ESLint:

```bash
npm run lint
```

The project includes tests for itinerary, budget, booking, and preferences functionality.

---

## GitHub Repository

The source code for this project is available here:

**https://github.com/Ruth19703/global-state**

## Live Application

[Add your deployed Rwando application URL here.]

## Video Demonstration

[Add your 4–6 minute YouTube Unlisted or Google Drive video URL here.]

The video demonstrates destination browsing, itinerary creation, activity reordering, budget management, checkout, authentication, Redux DevTools, React DevTools, and running the tests.

---

## Conclusion

Rwando demonstrates the use of multiple state management approaches in a React application. It combines Redux Toolkit for shared client-side state, React Context for authentication, and TanStack Query for server data. The application brings together destination discovery, itinerary planning, budget management, preferences, and simulated booking in one responsive trip-planning experience.

**Discover Rwanda. Plan Your Journey.**

# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s):None
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

## Week 2
- Tool(s): copilot
- What I asked for: why npm run dev blank?
- What I kept, changed or rejected, and why: because useState was called outside App component in App.jsx
- One thing the AI got wrong and how I fixed it: none

## Week 3
- Tool(s): ChatGPT

- What I asked for: Help me implement a mock API in CampusEats and fetch vendor data using `useEffect`.

- What I kept, changed or rejected, and why: I used the guidance to move vendor data into `public/api/vendors.json`, fetch the data using `fetch()`, and implement loading and error messages with a retry button. I kept my existing components and cart logic to maintain the current functionality.

- One thing the AI got wrong and how I fixed it: The initial example did not include the complete cart implementation. I retained my existing cart code and integrated the API-fetching functionality into it.

## Week 4 — Custom Hooks, Cart Context and Routing

### AI Assistance Used

- Used ChatGPT to understand and implement custom React hooks (`useLocalStorage` and `useVendors`).
- Used ChatGPT to understand React Context API and implement `CartProvider` and `useCart`.
- Used ChatGPT for guidance on React Router, including `BrowserRouter`, `Routes`, `Route`, `Link`, `NavLink`, `useParams` and `useNavigate`.
- Used ChatGPT to troubleshoot checkout form validation, order placement and navigation issues.
- Used ChatGPT to implement the assigned Daily Special with Countdown feature on the HomePage.

### Personal Feature

**Daily Special with Countdown (Matric last digit: 5)**

Implemented a Daily Specials section on the HomePage that:
- Displays menu items marked as daily specials.
- Shows the vendor name and item price.
- Displays a live countdown using `specialEndsAt`.
- Links each special item to its respective vendor menu page.

### Testing

- Tested cart persistence after refreshing the page.
- Tested checkout validation and order placement.
- Tested navigation to the Orders page.
- Tested Daily Special countdown and vendor navigation.

### Learning Outcome

Learned how to organise React applications using custom hooks, Context API and React Router. Also gained experience using JavaScript array methods such as `filter`, `map` and `flatMap` to display daily specials.

## Week 5 — Firebase Setup and Authentication

### AI Assistance Used

- Used ChatGPT to understand Firebase Authentication and integrate it with the CampusEats React application.
- Used ChatGPT to implement `AuthProvider` using React Context API.
- Used ChatGPT to implement email and password registration and login using Firebase Authentication.
- Used ChatGPT to implement Google Sign-In using `signInWithPopup()` and `GoogleAuthProvider`.
- Used ChatGPT to implement logout functionality using `signOut()`.
- Used ChatGPT to update `LoginPage.jsx` with authentication handling, loading states, error messages and navigation after successful login.
- Used ChatGPT to update the Header to display the logged-in user's name and provide login/logout navigation.
- Used ChatGPT to troubleshoot React Hook errors, import issues and Firebase authentication errors.

### Implementation

Implemented Firebase Authentication features that include:
- User registration with email and password.
- User login with email and password.
- Google Sign-In.
- Logout functionality.
- Authentication state monitoring using `onAuthStateChanged()`.
- Displaying the authenticated user's name or email in the Header.

### Testing

- Successfully built the project using `npm run build`.
- Checked Firebase Authentication requests using Chrome Developer Tools.
- Tested the email/password login request.
- Identified a Firebase HTTP 400 error that still requires investigation.
- Google Sign-In popup warnings were observed and require further verification.

### Learning Outcome

Learned how Firebase Authentication works with React Context API. Understood how to manage authentication states using `useState`, `useEffect` and `onAuthStateChanged()`. Also learned how to handle asynchronous authentication operations, display error messages and protect application routes based on the user's login status.

### One thing the AI got wrong and how I fixed it

The initial guidance suggested importing React Router from `react-router-dom`, but my project uses `react-router`. I checked the installed dependencies and corrected the import to use the existing package. I also corrected the Header implementation by placing React Hooks inside the `Header` component.




# Week 6 — AI Usage

### Tools Used
- ChatGPT (GPT-6) for coding guidance, debugging and explanations.
- Visual Studio Code for editing React and JavaScript files.
- Firebase Console for managing Firestore collections, documents and testing real-time updates.
- Browser Developer Tools for checking console errors.

### What I Asked AI
I used ChatGPT to help me understand and implement Firestore CRUD operations and real-time updates in CampusEats. I asked for guidance on implementing `subscribeToMenu()`, placing orders, displaying orders using `onSnapshot()`, changing pickup times and cancelling orders. I also asked for help implementing my personal feature, Daily Special with Countdown, using Firestore fields `special` and `specialEndsAt`. I used ChatGPT to troubleshoot errors in `DailySpecial.jsx` and `VendorCard.jsx`.

### What I Kept or Changed
I kept the suggestions that worked with my existing CampusEats project structure. I used the suggested Firestore subscription and cleanup logic in `useVendor.js` and reused `subscribeToMenu()` to receive live menu updates. I also updated `DailySpecial.jsx` to read the ending time from Firestore and display the countdown. For `VendorCard.jsx`, I removed the unnecessary `onSelect` callback and nested button because the vendor card already used React Router `Link` for navigation. I tested and adjusted the code based on the errors shown in my browser console.

### One Thing AI Got Wrong
Initially, ChatGPT suggested using `item.specialEndsAt.toMillis()` directly in the countdown component. However, my application showed the error `item.specialEndsAt.toMillis is not a function` because the value received was not a Firestore Timestamp object. I shared the browser console error and updated the code to handle different date formats instead of relying only on `toMillis()`.


## Week 7

### Tools used
- ChatGPT for understanding Firestore Security Rules, debugging and reviewing the implementation.
- Firebase Console for Authentication, Firestore Database and Rules Playground.
- Visual Studio Code for editing React components, JavaScript files and Firestore rules.

### What I asked AI
I asked ChatGPT to help implement vendor roles, vendor dashboards, live order updates, Firestore security rules and my personal feature, Daily Special with Countdown. I also asked for help testing whether students could access or modify protected data.

### What I kept or changed
I used the explanations and code suggestions to implement the vendor dashboard, menu management and Daily Special feature. I checked and adapted the code to fit my existing CampusEats project. I also used the suggested Firestore rules and tested the permissions using the Rules Playground.

### One thing AI got wrong
Some suggested code needed adjustments to match my existing project structure and data format. For example, my Daily Special countdown initially produced an error because `specialEndsAt` was not always received as a Firestore Timestamp. I had to adjust the countdown logic to support different date formats.



## Week 8

### Tools used
- ChatGPT (GPT-6) for implementation guidance, debugging, testing and explanations.
- Visual Studio Code for editing React components, hooks and configuration files.
- Vitest and React Testing Library for automated testing.
- Firebase Console and Firebase Hosting for deployment and verification.

### What I asked AI
I used ChatGPT to improve application performance through React memoization, callback memoization and lazy loading. I asked for help setting up Vitest and React Testing Library, writing tests for checkout validation, MenuItemCard and ProtectedRoute, and extracting my Daily Special countdown logic into a pure function. I also used ChatGPT to troubleshoot ESLint errors in my subscription hooks and configure Firebase Hosting.

### What I kept or changed
I kept the suggestions that worked with my existing CampusEats structure. I implemented automated tests and refactored the Daily Special countdown logic into `src/features.js`. I updated the subscription hooks and their callers to resolve lint issues while preserving Firestore subscriptions. I deployed the application using Firebase Hosting and verified the live website, authentication, vendor dashboard, menu, order placement and direct `/orders` route. All 11 automated tests passed.

### One thing AI got wrong
During lint troubleshooting, an initial suggestion introduced an `EMPTY_LIST` constant without replacing the original empty array arguments in every component. ESLint detected that the constants were unused. I corrected the affected subscription calls and reran ESLint until it passed without errors or warnings.

## Week 9 – PWA, Web App Manifest and Service Workers

**Tools used:**
- ChatGPT (GPT-6)
- Visual Studio Code
- Chrome Developer Tools
- Firebase Hosting

**What I asked AI:**
I asked ChatGPT to guide me through adding PWA features to CampusEats, including the web app manifest, application icons, responsive mobile header, hand-written service worker, offline caching, service worker registration and an Install App button. I also asked for help implementing my personal feature: a "Today's Special" shortcut that opens the Daily Special with its countdown.

**What I kept or changed:**
I used the suggested implementation and adapted it to my existing React and Firebase project. I added the manifest and PWA icons, configured the service worker to cache the application shell and assets, and registered it only in production. I also added the install prompt hook and the Daily Special shortcut. I ran ESLint, all 11 tests and the production build successfully, then deployed the application to Firebase Hosting.

**One thing AI got wrong or could not verify:**
AI initially guided me to test the Daily Special shortcut, but no active Daily Special was available in my Firestore data at that time. I tested that the normal application loaded correctly instead and will verify the shortcut when an active special is available.

## Week 10 — Workbox and Caching Strategies

### Tools used
- ChatGPT for guidance, explanations and troubleshooting.
- Visual Studio Code for editing project files.
- Chrome Developer Tools for testing the service worker and caching.

### What I asked AI
I asked ChatGPT to guide me through replacing my manually written service worker with `vite-plugin-pwa`. I also asked for explanations on Workbox caching strategies, navigation fallback, runtime image caching and how to implement an update prompt.

### What I kept or changed
I followed the step-by-step guidance to update `vite.config.js`, configure Workbox and implement `ReloadPrompt.jsx`. I also updated the application layout and CSS to display offline-ready and update notifications. I tested the implementation using Chrome Developer Tools to check Cache Storage and verify that images could still load when the browser was offline.

### One thing AI got wrong or could not verify
Initially, I used a PWA icon to test runtime caching, but it was already included in the precache. ChatGPT guided me to use an external image instead. I then confirmed that the image was stored in the `menu-images` cache and successfully loaded offline.

### Week 11 – Offline-First Architecture

I used ChatGPT as a learning guide while implementing the offline-first features in CampusEats.

The assistance covered Firestore persistent local caching, online/offline status detection, offline order submission, synchronization metadata, and the Daily Special countdown.

I also used ChatGPT to troubleshoot implementation errors and guide the creation of OfflineBanner tests.

All code changes were implemented, tested, and reviewed in my local development environment. I verified offline behavior using Chrome DevTools and ran ESLint and Vitest to check the application.
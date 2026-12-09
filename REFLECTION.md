# Week 1 Reflection

### 1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?

React gives me a more structured way to organize my code and UI. It is easier to connect multiple components and files together to create one page. In plain DOM code, I need to manually tell the browser what elements to create and how to update them, while React allows me to describe what the UI should look like based on the current data or state.

### 2. Why must a component name start with a capital letter?

A component name must start with a capital letter so React can recognize it as a custom component instead of a normal HTML element. For example, `Header` is treated as a React component, while `header` is treated like an HTML element.

### 3. What does a fragment `<>...</>` do, and why not just use a `<div>`?

A fragment allows me to group multiple elements without adding an extra element to the HTML structure. We use it instead of a `<div>` when we only need to group elements and do not need an actual container in the webpage.

### 4. Name one benefit of splitting the UI into small components.

One benefit is that the code becomes easier to manage and reuse. For example, I can create a `Button` component once and use it in different parts of the application instead of writing the same code repeatedly.





# Week 2 Reflection

### 1. What is the difference between props and state?

Props are data passed from a parent component to a child component. State is data that a component remembers and can update. When the state changes, React updates the UI.

### 2. Why do we use `.map()` in React?

We use `.map()` to display a list of items from an array. In CampusEats, it helps display menu items and vendor cards without writing the same code repeatedly.

### 3. What is the purpose of `onClick`?

`onClick` allows the application to respond when a user clicks something. In CampusEats, clicking a vendor changes the menu, while clicking the Add to Cart button adds an item to the cart.

### 4. Why do we use `useState`?

We use `useState` to store and update information in a component. In CampusEats, it remembers the selected vendor and the items added to the cart. When the state changes, the UI updates automatically.

### 5. Why should we use a new array when updating the cart?

We should create a new array when updating the cart because React detects state changes more reliably when a new array is created. Using `setCart((prevCart) => [...prevCart, item])` adds an item without modifying the original array.

# Week 3 Reflection

### 1. What is the purpose of `useEffect` in React?

We use `useEffect` to run code after a component renders. In CampusEats, it helps fetch vendor data from the mock API when the application loads.

### 2. Why do we use `fetch()` in CampusEats?

We use `fetch()` to request data from the API. In CampusEats, it retrieves vendor and menu information from `public/api/vendors.json` so the application can display the data.

### 3. Why do we need loading and error states?

Loading states inform users that the application is retrieving data. Error states inform users when something goes wrong, such as when the API request fails. In CampusEats, users can also click the Try again button to reload the vendor data.

### 4. What is the purpose of `AbortController`?

`AbortController` allows us to cancel a fetch request when it is no longer needed. In React, we use it in `useEffect` cleanup to prevent unnecessary requests when a component is removed or the effect runs again.

### 5. What is the difference between importing local data and fetching data from an API?

Importing local data means accessing data directly from a file in the project. Fetching data from an API means requesting data through a URL. In CampusEats, we use `fetch('/api/vendors.json')` to retrieve vendor data instead of importing `vendors.js` directly.





# Week 6 Reflection

### 1. Explain step by step what happens from clicking Place Order until the new order appears on the Orders page.

When the user clicks the Place Order button, the `handlePlaceOrder()` function in `CartPage.jsx` is called. It uses `placeOrders(user, cart, details)` from `orders.js` to save the order into Firestore. The `placeOrders()` function groups the cart items by vendor and creates order documents using a Firestore batch write. After the order is saved successfully, `clearCart()` removes the items from the cart and `navigate('/orders')` takes the user to the Orders page. The `useMyOrders()` hook uses `subscribeToMyOrders()` to listen for the user's orders. We do not need to call `setOrders()` manually because Firestore's `onSnapshot()` automatically updates the data when changes happen.

### 2. Why is orders a top-level collection, and why does each order copy vendorName and each item's name and price instead of storing only IDs?

The `orders` collection is stored at the top level because orders can be accessed and queried independently from vendor documents. Each order stores the `vendorName` and the names and prices of the purchased items instead of only storing their IDs. This makes it easier to display order details without fetching the vendor and menu documents again. It also keeps the original item information even if the vendor changes the menu or price later. The `studentUid` field is also used to identify which student owns the order.

### 3. My Personal Feature — Daily Special with Countdown

My personal feature is Daily Special with Countdown because the last digit of my matric number is 5. The feature data is stored in the Firestore path `vendors/{vendorId}/menu/{itemId}`. Each special menu item has a Boolean field called `special` and a Timestamp field called `specialEndsAt`. The `subscribeToMenu()` function in `src/services/vendors.js` uses `onSnapshot()` to listen for menu changes in real time. In `MenuItemCard.jsx`, I use `{item.special && <DailySpecial item={item} />}` to display the countdown when an item is a daily special. In `DailySpecial.jsx`, the line `const value = item.specialEndsAt` reads the ending time from the Firestore menu item data.

### 4.3 Bugs Encountered

**Bug 1: Daily Special Countdown Error**

I received the error `item.specialEndsAt.toMillis is not a function` in the browser console. This happened because the value received by the component was not always a Firestore Timestamp object. I fixed it by updating the countdown logic to handle different date formats, including Firestore Timestamp, JavaScript Date, string and numeric values. After the fix, the component could calculate the remaining time without relying only on `toMillis()`.

**Bug 2: VendorCard onSelect Error**

I received the error `onSelect is not a function` when clicking a vendor card. This happened because `HomePage.jsx` only passed the `vendor` prop, but `VendorCard.jsx` was trying to call `onSelect(vendor.id)`. I fixed it by removing the unnecessary `onSelect` callback and nested button. I used the React Router `Link` component directly to navigate to the selected vendor page.


# Week 7 Reflection

### 1. Explain one Firestore security rule line by line.

One of the security rules I implemented is the menu rule:

```javascript
match /menu/{itemId} {
  allow read: if true;

  allow write: if isAdmin()
    || (signedIn() && vendorOwner(vendorId) == request.auth.uid);
}
```

The `match /menu/{itemId}` identifies each menu item under a vendor. The `allow read: if true` allows anyone to view the menu items. The `allow write` condition allows an admin or the owner of the vendor to create, update or delete menu items. The `isAdmin()` function checks whether the signed-in user has the admin role. The `signedIn()` function checks whether the user is authenticated, while `vendorOwner(vendorId)` checks the owner of the vendor. This prevents students and other unauthorized users from changing menu information, including the price and Daily Special end time.

### 2. Who can read and write users, vendors, menu and orders?

For the `users` collection, users can read their own profile, while admins can read all user profiles. A user can create their own profile with the student role, and update it without changing their role. Only admins can delete user profiles or make administrative changes. For the `vendors` collection, approved vendors can be read by everyone, while admins and the vendor owner can also read their own vendor document. A user can apply to become a vendor, but the application must have their own UID as the owner and `approved` set to false. Only admins can delete vendor documents. For the `menu` collection, everyone can read menu items, but only admins and the vendor owner can write them. For the `orders` collection, students can read their own orders, vendor owners can read orders belonging to them, and admins can read all orders. Students can create their own orders and update only the pickup time while the order is still Received. Vendor owners can update only the order status, while students can delete only their own orders that are still Received.

### 3. Why is hiding vendor buttons in React not enough to protect a menu price?

Hiding vendor buttons in React is not enough because the frontend only controls what users see on the screen. A student could still try to change a menu price by using the browser console or sending a direct request to Firestore. React does not provide database security because users can interact with the backend without using the application's buttons. Firestore Security Rules provide the actual protection by checking every database request. In my project, the menu write rule allows only admins and the owner of the vendor to change menu items. Therefore, when a student tries to update a menu price, Firestore rejects the request with a permission-denied error.




# Week 8

## 4.1 Tests

I created automated tests using Vitest and React Testing Library. The validation tests check that checkout requires a valid name, Mahallah and pickup time, helping catch invalid form submissions. The MenuItemCard tests check that item details and prices display correctly, the Add to Cart button calls the correct function, and sold-out items cannot be added. The ProtectedRoute tests check that guests are redirected to login while authenticated users can access protected pages. I also tested my Daily Special countdown function with different time conditions, including two hours and five minutes remaining, less than one minute remaining, and an already-ended offer. All four test files passed, with 11 tests passing in total.

## 4.2 Deployment

I deployed CampusEats using Firebase Hosting with the existing Firebase project. I configured the hosting public directory as `dist` and added a rewrite rule to direct application routes to `index.html`. I then ran `npm run deploy`, which builds the application and deploys both the website and Firestore security rules. The live website is https://campuseats-2329805.web.app. One important configuration issue was ensuring that direct navigation and page refreshes on React routes would work correctly, so I configured the Firebase SPA rewrite. I verified that the `/orders` route loads after refreshing and that login, the vendor dashboard, menu and student order placement work on the deployed website.

## 4.4 One Thing I Would Change

If I could change one decision from Weeks 5–8, I would introduce automated testing earlier in the development process. Previously, I relied heavily on manually checking features after implementation. Writing tests later required me to revisit existing components and understand their expected behaviour before testing them. Starting with tests earlier would help identify bugs sooner and reduce the risk of breaking existing features when adding new functionality. It would also make future changes to CampusEats easier to maintain and verify.
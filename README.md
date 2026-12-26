# CampusEats

**Live Website:** https://campuseats-2329805.web.app


# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Vendor Contributions

Vendor 1 – Kik Foodie: My own shop, containing 8 menu items across Food, Drinks and Dessert categories.

Vendor 2 – Nasi Bangla: Classmate's shop contributed by matric number 2418507, containing 8 menu items.

Vendor 3 – Thousand Sunny: Classmate's shop contributed by matric number 2419671, containing 8 menu items.

Firebase project ID: campuseats-2416464


## Offline Behaviour

| Feature | Online | Offline |
|---|---|---|
| App shell | Loads normally | Loads from precache |
| Navigation | Network-first | Falls back to index.html |
| Menu images | Loads from network | Uses cached images |
| Firebase data | Fetches latest data | May be unavailable if not previously cached |
| Google/Firebase services | Available | Require internet connection |


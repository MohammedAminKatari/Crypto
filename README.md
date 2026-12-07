# Crypto Demo

A frontend-only cryptocurrency dashboard built with React, JavaScript, CSS, and Vite. Login, wallet actions, market listings, and transaction history use demonstration data; nothing connects to real accounts, markets, or financial services.

## Dependencies

- **React** and **React DOM** render the interface.
- **React Router** connects the pages and handles navigation.
- **Vite** runs the local development preview and creates production builds.
- **ESLint** checks the JavaScript and React code.

Node.js and npm are needed only to install packages and run the local development tools. There is no Node.js/Express backend, database, or external API integration.

## Run locally

```sh
npm install
npm run dev
```

Use `npm run lint` to check the code and `npm run build` to create a production build.

## Demo profile

The demo profile and preferences are saved in this browser's local storage. Photos must be JPG, PNG, or WebP and no larger than 1 MB. Passwords are not saved, and authentication is simulated.

## Demo wallet

USD cash and listed cryptocurrency deposits and withdrawals are simulated in this browser. They update balances, portfolio values, asset distribution, and transaction history using mock prices. Withdrawals cannot exceed the selected demo balance. These actions do not move real funds or connect to financial services.

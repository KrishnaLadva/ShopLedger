# ShopLedger

ShopLedger is a small Node.js and Express point-of-sale app for a retail and wholesale shop. It supports product and stock management, GST-aware checkout, coupon discounts, printable invoices, customer credit (Khata), payment settlements, and reports.

## Requirements

- Node.js and npm

## Run locally

From the project directory, install dependencies and start the app:

```powershell
npm install
npm start
```

Then open [http://localhost:3000](http://localhost:3000). To use another port, set `PORT` before starting the server (for example, in PowerShell: `$env:PORT=3100; npm start`).

## Tests

Run the existing tests with Node's built-in test runner:

```powershell
node --test
```

The `npm test` script is currently a placeholder and does not run these tests.

## Project layout

- `server.js` starts Express, serves the browser app, and mounts API routes.
- `routes/` contains product, order, customer, and reporting endpoints.
- `lib/` contains reusable pricing, tax, inventory, ledger, invoice, date, storage, and reporting logic.
- `public/` contains the browser interface, JavaScript, and stylesheets.
- `config.js` contains shop, tax, and coupon configuration.
- `data/db.json` stores the app's local products, orders, customers, and related records.
- `test/` contains automated tests; `docs/` contains project documentation and diagrams.

## Data and configuration

The app writes operational records to `data/db.json`. Keep a backup before experimenting with real records, and do not commit real customer or business data. Review `config.js` before sharing the repository; it includes configuration such as the admin key. Set secrets through environment variables before using the app in a shared or public environment.

This project is a local development app by default. Running it with `npm start` makes it available on the local machine; public hosting requires a separate deployment and production data/security setup.

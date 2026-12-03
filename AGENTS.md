# Repository Guidelines

## Project Structure & Module Organization

ShopLedger is a Node.js/Express POS, Khata ledger, and GST invoicing app. `server.js` wires the application and `config.js` holds shop, tax, and coupon settings. `routes/` contains the products, orders, customers, and reports endpoints; `lib/` holds pricing, tax, inventory, ledger, persistence, invoice, date, and report logic. Browser assets are in `public/` (`index.html`, `js/app.js`, `css/style.css`). `data/db.json` is the current JSON-backed application store. `docs/` contains repository documentation and diagrams. There is no test directory in this repository.

## Build, Test, and Development Commands

- `npm start` runs `node server.js` and serves the app on `PORT` or port 3000.
- `npm test` is currently a placeholder that prints “Error: no test specified” and exits unsuccessfully; it does not execute tests.
- No build, lint, or formatter scripts are configured. Do not treat successful installation as verification; review changed behavior directly until automated checks are added.

## Coding Style & Naming Conventions

Follow existing CommonJS JavaScript style: two-space indentation, single-quoted strings, semicolons, and `var` declarations. Keep route files named for their resource (`routes/orders.js`) and use lower camel case for functions and variables (`computeTotals`, `customerId`). Put reusable business rules in `lib/` rather than duplicating them across routes. Preserve the existing JSON schema when updating data handling, and avoid committing secrets or live customer data.

## Testing Guidelines

No framework, test files, or coverage threshold is configured. For changes to order, pricing, GST, coupons, Khata, or inventory behavior, manually check representative boundary cases and compare saved order figures with invoice/reconciliation figures. Do not claim `npm test` passed: the configured script is a deliberate failing placeholder.

## Commit & Pull Request Guidelines

Recent history uses short, descriptive, lowercase summaries (for example, `support hsn gst slabs and coupon maxDiscount caps`). Follow that style: describe the change directly and keep the subject concise. In pull requests, explain the behavior change, list affected routes/modules, include manual verification details, and add screenshots for visible UI changes. Link the related issue when one exists and call out changes to `data/db.json` or its schema.

## Security & Configuration Tips

`config.js` contains operational settings, including an admin key. Do not expose it in client code, logs, screenshots, or commits to public repositories. The app persists business records in `data/db.json`; protect backups and avoid using real customer data in examples.

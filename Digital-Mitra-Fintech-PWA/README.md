# Digital Mitra — Installable Fintech Presentation Demo

An original mobile-first Progressive Web App (PWA), built using plain HTML, CSS and JavaScript. No dependencies, no backend or credentials needed. All transaction data is fictional and stored locally on the current device.

## Run on Windows (XAMPP)
1. Copy the contents of the dist folder into C:\xampp\htdocs\digital-mitra\.
2. Start Apache in XAMPP.
3. Open http://localhost/digital-mitra/ in Chrome or Edge.
4. Press the download/install icon in the header or choose Install App from the browser menu.

Alternative: if Python is installed, double-click START-DEMO.bat. The demo runs at http://localhost:8080/. For an online customer demo, upload the **contents** of dist/ to an HTTPS-enabled hosting directory.

## Installing on mobile
- Android Chrome: open the HTTPS-hosted URL and choose Install app / Add to Home screen.
- iPhone Safari: Share > Add to Home Screen.
- Localhost works on the same computer; a plain HTTP LAN IP may not support PWA installation.
- First visit requires a successful connection. Offline app-shell availability depends on browser support.
- Opening index.html directly may display the UI, but installation and offline service worker require localhost or HTTPS.

## Customer demo
1. Open Dashboard, then select an AePS Withdrawal.
2. Choose a sample bank, customer and amount. Select a simulated outcome.
3. Review the request and confirm. Transaction history and the demo wallet update for applicable success results.
4. Open the transaction to share the demo receipt or Print / Save as PDF.
5. Try recharge, utility bills, money transfer, settlement or demo wallet top-up.
6. Open Profile to switch to Distributor or Super Admin workspaces; manage sample partners and view reports.
7. Use Profile > Reset demo data to return to initial fictional values.

## Files
- dist/index.html: page shell
- dist/app.css: responsive styling
- dist/app.js: application screens, mock wallet, transaction simulations, role switching, receipts and browser storage
- dist/manifest.webmanifest: install metadata
- dist/sw.js: offline app shell
- dist/icons/: app icons
- START-DEMO.bat: local Python web server launcher

## Important limitations
This is a presentation prototype, not a real fintech backend. The startup wallet/earnings, provider names, sample references, performance chart, and commissions are fictional. Role switching is not authentication. LocalStorage is not a secure financial database or real ledger. No Aadhaar, biometric, OTP, PIN, or real card/bank information is collected. No API calls, actual payments, money movement, account opening, KYC verification, hardware SDK integration or payment reconciliation take place. The receipt is explicitly marked DEMO and is not proof of payment. Do not collect actual customer information or use this app for real banking. Production requires an authorised provider agreement, regulated integration, appropriate secure server/authentication/ledger, independent security assessment, approvals, and full testing.

# BizPilot Mobile
Standalone Android/iOS React Native + TypeScript (Expo) business management client. Connect to the separate BizPilot PHP web/API repository. One backend, one data store.

```sh
cp .env.example .env
# Set EXPO_PUBLIC_API_URL to your HTTPS PHP domain ending /api
npm install
npx expo install --fix
npm run typecheck
npx expo start
```
Expo SDK 53 pins are initial development versions; use current compatible SDK and validate with Expo before production builds. No node_modules or package-lock generated in this environment.

Owner/manager/cashier roles with native screen and button transitions, inventory, POS, sales, customer credit, expenses, one-line invoices, employee/attendance, enquiries storefront and billing status. The platform admin lives on the PHP website. No payment secrets in mobile. Optional external Paystack checkout on internal/approved builds is controlled by EXPO_PUBLIC_ENABLE_EXTERNAL_BILLING=1. See [docs/MOBILE-BUILD.md](docs/MOBILE-BUILD.md).
## GitHub
Create a new separate repository named bizpilot-mobile, then:
```sh
git init -b main
git add .
git commit -m "Initial BizPilot mobile application"
git remote add origin https://github.com/YOUR-USERNAME/bizpilot-mobile.git
git push -u origin main
```
Never commit .env, signing credentials, actual customer data or tokens.
## Testing
This package contains source and original asset files, not compiled APK/IPA. Expo dependencies, TypeScript, real Android/iOS testing and gateway access must be verified before publishing. See docs/VALIDATION.md.

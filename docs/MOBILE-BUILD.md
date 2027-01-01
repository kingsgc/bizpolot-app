# Mobile build and hosting integration
1. Deploy PHP web backend in staging, run schema and check /api/health. Use HTTPS domain, never a real localhost on physical phone. Copy .env.example; API URL ends in /api. No DB or gateway secret belongs in mobile.
2. Install a supported Node LTS + compatible Expo Go version. Run npm install, npx expo install --fix, npm run typecheck, npx expo start. Scan QR code or use Android emulator / iOS simulator on macOS. Expo SDK and store targets change; align current SDK before publication. Commit the generated package-lock after successful install.
3. For internal/staging build, optionally EXPO_PUBLIC_ENABLE_EXTERNAL_BILLING=1 so owner billing opens only verified checkout.paystack.com hosted URLs from server. After completion return to app, refresh billing and verify the reference. Test cancellation and reconnect. Distribution defaults to 0 (no external billing button); choose policy-compliant checkout approach based on current Play/Apple rules and actual account eligibility. A merchant can purchase access in the web client and the mobile client syncs entitlement. No in-app card entry.
4. Build and sign with your own Expo and store accounts. Confirm package identifiers ng.bizpilot.app are available:
   ```sh
   npx eas-cli login
   npx eas-cli build:configure
   npx eas-cli build --platform android --profile preview
   npx eas-cli build --platform android --profile production
   npx eas-cli build --platform ios --profile production
   ```
   Preview profile produces internal Android APK; production build credentials required. Complete applicable developer registration, privacy disclosures, support/recovery, screenshots and review.
5. Test small screens, font scaling, reduced motion, keyboard behavior, poor connection, POS order retry and stale prices, staff expiry/suspension, store request amounts, login/logout and Paystack return. Do not record real sales when testing; use staging.
6. No offline transaction queue. For a network timeout, stay on the same action screen and retry with its existing request key or check history; do not re-enter a possibly committed action under a new key. No true AI service yet; insights based on recorded data.

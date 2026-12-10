# WORLD KNOWLEDGE — Android starter project

This is a working, mobile-friendly offline-first web app (PWA starter), not a signed Android APK/AAB and not yet a Play Store release.

## Included
- Searchable subject directory
- Saved collections using local device storage
- A simple practice quiz
- Service worker caching for offline use after the first successful load
- No login, payment processing, analytics, or external content downloads

## Test on your Android phone with Acode
1. Extract this ZIP into a folder.
2. Open `index.html` in Acode and preview it in a browser.
3. Test search, subject cards, saved collections and quiz.
4. For offline PWA testing, host the folder over HTTPS (for example, GitHub Pages). Service workers generally do not work from a `file://` preview.

## Put the project on GitHub / Replit
- Create a GitHub repository and upload all files in this folder.
- In Replit, create/import a project from the GitHub repository.
- Deploy as a static site. Use the HTTPS URL to test installability and offline caching.

## Wrap as an Android app
Use Kodular's Web Viewer component with your hosted HTTPS app URL for a quick wrapper prototype. For a production Play Store app, use a proper Android project in AndroidIDE/Android Studio with a WebView or native UI, a stable package ID, app icon, versioning, privacy disclosures, and tested offline behavior. A thin website wrapper may not meet Google Play quality requirements on its own.

## Before Google Play submission
1. Create/verify your Google Play Console developer account.
2. Confirm current target API, app bundle (AAB), testing-track, identity, and policy requirements in Play Console.
3. Build and test a signed Android App Bundle; do not upload an unsigned debug APK.
4. Publish a privacy policy if required by the data practices and complete Data safety, content rating, ads, and app access declarations accurately.
5. Do not add paid subscriptions or lifetime purchases until a compliant billing flow and entitlement validation are implemented. This starter has no payment processing.
6. Add substantial, accurate learning content only when you have rights to distribute it.

## Important limitations
- This starter is a prototype, not a finished commercial education platform.
- It does not contain thousands of complete lessons or books.
- It does not implement accounts, cloud sync, subscriptions, lifetime purchases, ads, or server-side security.
- No app can be guaranteed immediate Play Store approval.

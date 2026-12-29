# NAIRA GROUP — Firebase Edition

Premium navy-and-gold company website with Firebase Authentication, Firestore, Storage, Cloud Functions and Firebase Hosting.

## Important
- The website is in `public/`.
- Firebase project ID: `naira-group`.
- Cloud Functions deployment requires the Firebase Blaze billing plan. Set budget alerts before deploying; usage beyond free quotas can incur charges.
- This package does not create a first administrator automatically. Admin access must be granted securely by the project owner using Firebase Admin SDK / a trusted server environment. Never expose a service-account key in this repository or browser code.
- Firebase web config is public client configuration. Protect data with the included rules, not by hiding the API key.

## Deploy
1. Install Node.js and Firebase CLI on a computer or cloud development environment.
2. Run `firebase login`.
3. Run `firebase use naira-group` (or `firebase init` and select the existing project).
4. Deploy rules and hosting: `firebase deploy --only hosting,firestore:rules,firestore:indexes`.
5. Deploy backend functions separately after enabling billing: `firebase deploy --only functions`.

## Admin setup
1. Create the founder's user in Firebase Authentication (Email/Password).
2. On your own computer: `cd functions && npm install`
3. Set GOOGLE_APPLICATION_CREDENTIALS to the path of a service-account key kept OUTSIDE this project.
4. `node scripts/grant-owner.js founder@example.com`, then sign in again.

Functions need Node 22 and the Blaze plan. The contact form only works after functions are deployed.
Storage is not used by the site. Deploy its rules (`--only storage`) only after enabling Blaze.

## Current features
- Responsive public pages: home, about, companies, investors, careers, partnerships, technology, news and contact.
- Admin login and protected admin dashboard.
- Admin news publishing/deletion.
- Enquiry submission through a validated callable Cloud Function.
- Firestore and Storage security rules.

## Before launch
Set up App Check, configure authorized domains, set billing alerts, review privacy/legal text, and test rules in Firebase Emulator Suite. Replace placeholder company statements with verified company information.

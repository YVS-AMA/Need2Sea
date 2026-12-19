# Need2Sea

Need2Sea digitises the On-Board Training Record Book (TRB) that deck cadets keep during their sea-going internship, as required by the IMO STCW Convention. It is a Proof of Concept developed for the Antwerp Maritime Academy.

The app works fully offline. Cadets record tasks, voyages, ship particulars and steering hours on their phone. A supervising officer approves a task by scanning a QR code from the cadet's phone and showing a QR code back.

## Current status

| Area | Status |
|---|---|
| Cadet onboarding, task book (TRB section 7, deck), journeys, ship particulars, steering certificate hours | Implemented, stored locally |
| Supervisor approval via QR exchange | Implemented; **the signature is not yet cryptographic** |
| Backend, accounts, synchronisation, Academy web view | Not implemented yet |
| COLREGS and projects sections | Not implemented yet (tiles hidden) |
| Engineer TRB | Not implemented |

The full assessment, requirements matrix and roadmap are kept in the project documentation outside this repository.

## Technology

- Expo SDK 54, React Native 0.81 (New Architecture), React 19, TypeScript
- Tamagui (UI), React Navigation 7
- WatermelonDB on SQLite for local storage (requires native code, so the app does **not** run in Expo Go)
- expo-camera (QR scanning), react-native-qrcode-svg, expo-local-authentication (biometric unlock)

## Getting started

Requirements: Node.js 20 or later and npm.

```bash
npm ci          # install dependencies (uses legacy-peer-deps via .npmrc)
npm test        # unit tests (Jest, jest-expo preset)
npm run typecheck
```

### Running the app

Because WatermelonDB uses native code, you need a **development build**, not Expo Go.

**Option A: cloud build with EAS (recommended, no Android Studio needed)**

1. Create an Expo account and log in: `npx eas-cli login`.
2. Link the project to your account: `npx eas-cli init` (this replaces `extra.eas.projectId` in `app.json`).
3. Build an installable Android development build: `npx eas-cli build --profile development --platform android`.
4. Install the APK from the link EAS gives you, then start the bundler with `npx expo start` and open the app.

For a standalone demo build without the bundler, use the `preview` profile: `npx eas-cli build --profile preview --platform android`.

**Option B: local build**

With Android Studio and an emulator or device connected: `npm run android`. On macOS with Xcode: `npm run ios`.

### Demo data

A normal build seeds only the reference catalogue (ship types, competencies, tasks). To also seed example task attempts for demonstrations, build with:

```bash
EXPO_PUBLIC_DEMO_DATA=true npx expo start
```

Demo data must never be enabled in a build given to real cadets.

## Project structure

```
App.tsx                      entry point: database init, providers, navigation
src/navigation/              root navigator and one stack per role (cadet, supervisor, hydrography)
src/pages/                   screens
src/components/              UI components per role
src/hooks/                   data hooks (database queries, QR handling)
src/models/                  WatermelonDB models
src/databaseConfig/          schema, migrations, database setup, seeding
assets/seed-data/            CSV reference data (ship types, competencies, TRB tasks)
```

## Database changes

The schema version is in `src/databaseConfig/schema.ts`. Any change to the schema must bump the version **and** add a migration step in `src/databaseConfig/migrations.ts`. Without a migration, existing local records would be lost, and the device holds the only copy of a cadet's record until synchronisation is implemented.

## Known limitations

- No backend or synchronisation: the phone holds the only copy of the record. Removing the profile deletes it permanently.
- Roles are chosen during onboarding and are not verified.
- The supervisor "signature" is a text marker, not a cryptographic signature.
- Local data is not encrypted.
- The Android build has been verified at bundle level; running on devices requires an Expo account (see above).

# SmartHome React Native

## Overview
A blank Expo-powered React Native starter ready for future SmartHome features. Use it to prototype screens, services, and device flows before wiring real data sources.

## Requirements
- Node.js 18 or newer
- npm 10 or newer (bundled with Node)
- Expo Go for quick device previews (optional)
- Android Studio or Xcode if you plan to run dedicated emulators (optional)

## Setup
1. Install dependencies (already run during scaffolding, repeat if needed):
   ```bash
   npm install
   ```
2. Run Expo diagnostics whenever dependencies change:
   ```bash
   npx expo-doctor
   ```

## Available Scripts
- `npm run start` – launches Expo CLI with prompts for Android, iOS, or Web targets.
- `npm run android` – opens the project in an attached Android device or emulator.
- `npm run ios` – opens the iOS simulator (requires macOS).
- `npm run web` – serves the project through Expo's web renderer.

## Project Structure
- `App.js` – UI entry point.
- `index.js` – registers the root component.
- `app.json` – Expo configuration metadata.
- `assets/` – holds default icons, splash assets, and fonts.
- `.github/` – automation checklist for this workspace.

## Development Flow
1. Run `npm run start` and choose the desired platform in the Expo CLI menu.
2. Scan the QR code with Expo Go (Android/iOS) or open the provided tunnel URL in a simulator.
3. Edit `App.js`; Expo refreshes automatically.
4. Keep `npx expo-doctor` handy to detect incompatible packages early.

## Mobile Dashboard
- Top navigation chips collapse into a horizontal scroll and a compact floating bottom bar for quick access on phones.
- Hero metrics, mini widgets, and shortcut cards switch to carousels so cards remain legible without horizontal stretching.
- Cards that previously used multi-column grids now stack full-width, improving readability on ~360px screens.
- Extra padding is reserved for the floating navigation, so scrolling content never hides behind the controls.

## Next Steps
- Define navigation (React Navigation, Expo Router, etc.).
- Add linting/testing (ESLint, Jest, React Native Testing Library).
- Connect to SmartHome services or mock APIs as requirements solidify.

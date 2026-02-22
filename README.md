# SkyCast - Modern Expo Weather App

SkyCast is a production-style Expo React Native weather app with live forecasts, air quality, radar map overlays, location-aware updates, offline cache, and polished mobile UI.

Built with Expo SDK 54, React Native, React Navigation, and OpenWeatherMap APIs.

## Features

- Live weather by current location
- 5-day forecast summary
- Air quality metrics (AQI, PM2.5, PM10, O3, NO2)
- Interactive map with precipitation overlay
- Radar snapshot tile
- City search (geocoding)
- Favorites management (persisted locally)
- AI-style outfit suggestion
- Offline-first cache for latest weather snapshot
- Background weather refresh task
- Notification alerts (supported in development builds)
- Branded startup welcome screen and custom app icon assets
- Modern visual system (gradient atmospheres, frosted cards, animated reveal effects)

## Tech Stack

- Expo SDK 54
- React Native + TypeScript
- React Navigation (bottom tabs + nested stacks)
- React Native Paper (Material 3)
- Expo Location
- Expo Notifications
- Expo Task Manager + Expo Background Task
- React Native Maps
- AsyncStorage

## Project Structure

```text
src/
  components/      # Reusable UI (hero, cards, backdrop, reveal)
  context/         # Global weather state + actions
  navigation/      # Tab + stack navigators and route types
  screens/         # Home, Search, Favorites, Settings, details
  services/        # API client, cache, background tasks, demo fallback
  theme/           # Material theme tokens
  types/           # Shared app/domain types
  utils/           # Outfit logic, radar helpers
assets/
  icon/splash/logo assets
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create `.env` in the project root:

```env
EXPO_PUBLIC_OPENWEATHER_API_KEY=your_32_character_openweather_key
```

Important:
- OpenWeather free keys can take up to a few hours to activate.
- Key must be 32 hex characters.

### 3. Start the app

```bash
npx expo start -c
```

## Run Targets

- Expo Go: core app flow works, but push/background behavior is limited by Expo Go runtime.
- Development build (`expo run:*` or EAS dev client): recommended for full notifications/background behavior.

## Scripts

```bash
npm run start
npm run android
npm run ios
npm run web
```

## Configuration Notes

- App config is in `app.json`.
- Icons/splash are sourced from:
  - `assets/icon.png`
  - `assets/adaptive-icon.png`
  - `assets/splash-icon.png`
  - `assets/logo.png`
- If launcher icon/name does not update on device:
  1. Uninstall existing app
  2. Rebuild and reinstall

## API Integration

OpenWeather endpoints used:

- `/data/2.5/weather`
- `/data/2.5/forecast`
- `/data/2.5/air_pollution`
- `/geo/1.0/direct`

The API layer validates key format and surfaces detailed server error messages to improve debugging.

## Background Tasks and Notifications

- Weather refresh is registered with `expo-background-task`.
- Air quality alert notifications are scheduled when AQI is poor.
- In Expo Go, notification/background capabilities are intentionally limited by Expo.

## Fallback Behavior

If API key is missing/invalid/not yet activated, the app can load a demo weather snapshot so UI remains usable while backend access is unavailable.

## Troubleshooting

### Weather not loading

- Verify `.env` exists (not only `.env.example`)
- Confirm key format is valid (32 hex chars)
- Wait for OpenWeather key activation if recently created
- Restart Metro with cache clear:

```bash
npx expo start -c
```

### Splash / app icon not updating

- Rebuild and reinstall app after changing icon/splash assets
- Clear old app from emulator/device before reinstall

### Notifications warning in Expo Go

This is expected. Use a development build for full notifications support.

## Security

- Never commit real API secrets beyond public client keys intended for app-side usage.
- Rotate keys if accidentally exposed.

## Roadmap Ideas

- Severe weather alert thresholds in settings
- Dynamic weather-themed headers/backgrounds by condition
- Native home-screen widgets (requires native extensions)
- Advanced hourly chart visualizations

## License

MIT (or update to your preferred license).

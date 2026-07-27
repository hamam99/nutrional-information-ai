# NutriScan AI

Scan food product labels with your camera and get instant AI-powered ingredient analysis. Powered by [DeepSeek](https://deepseek.com) and built with [Expo](https://expo.dev) SDK 56.

## Prerequisites

- [Bun](https://bun.sh) (package manager)
- [Expo Go](https://expo.dev/go) app on your phone, or an Android/iOS simulator

## Figma

- [Figma](https://www.figma.com/design/3LkKAEzDLxSyHU4RHzZLhF/nutriscan-ai?node-id=0-1&t=snO3QaPdkSaekVOb-1) (Design app)

## Getting started

```bash
# 1. Install dependencies
bun install

# 2. Set your DeepSeek API key
cp .env.example .env
# Edit .env and replace the placeholder with your real key

# 3. Start the dev server
bun start
```

Scan the QR code with Expo Go, or press `a` for Android emulator / `i` for iOS simulator.

## DeepSeek API key

The app calls DeepSeek to analyze food ingredient lists.

1. Get an API key at [platform.deepseek.com](https://platform.deepseek.com)
2. Open `.env` and set:
   ```
   EXPO_PUBLIC_DEEPSEEK_API_KEY=sk-your-key-here
   ```
3. Restart the dev server for the change to take effect

> ⚠️ `EXPO_PUBLIC_` variables are bundled into the app. Do not commit `.env` to version control (it's already in `.gitignore`).

## Project structure

```
src/
  app/                         # Expo Router file-based routes
    _layout.tsx                 # Root layout (Stack navigator)
    (tabs)/
      _layout.tsx               # Tab bar (Scanner, History, Profile)
      index.tsx                 # Scanner screen — camera / gallery pick
      history.tsx               # Scan history with persistent storage
      profile.tsx               # User profile
    product-analysis.tsx        # Full-screen ingredient analysis overlay
  components/                   # Reusable UI components
    BigLoading.tsx              # Full-screen loading overlay
    Container.tsx               # Page wrapper
    ThemeButton.tsx             # Styled button with shadow
    themed-text.tsx             # Typed text with font support
    ...
  services/
    deepseek.ts                 # DeepSeek API client (validate + analyze)
  stores/
    use-scan-store.ts           # Current scan state (image, text, result)
    use-history-store.ts        # Persistent scan history (AsyncStorage)
  constants/
    env.ts                      # Typed env variable accessor
    theme.ts                    # Colors, spacing tokens
  hooks/                        # Custom React hooks (theme, color scheme)
  assets/                       # Fonts, images, icons
```

### Data flow

```
Scanner screen                DeepSeek API                   Analysis screen
─────────────                 ────────────                   ───────────────
Camera/Gallery → OCR text ──→ analyzeIngredients() ──→ ingredient breakdown
                                    │                        (overlay)
                                    └──→ History store (persisted)
```

## Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `bun start`       | Start Expo dev server    |
| `bun run android` | Build and run on Android |
| `bun run ios`     | Build and run on iOS     |
| `bun run web`     | Start web version        |
| `bun run lint`    | Run ESLint               |

## Tech stack

- **Framework:** Expo SDK 56 + React Native 0.85
- **Routing:** expo-router (file-based, typed routes)
- **State:** Zustand (in-memory + AsyncStorage persistence)
- **Styling:** NativeWind (Tailwind CSS for React Native)
- **AI:** DeepSeek API (OpenAI-compatible chat completions)
- **OCR:** expo-text-extractor
- **Package manager:** Bun

## License

MIT

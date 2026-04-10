# AGENTS.md

## Commands

```bash
npm install         # Install dependencies
npx expo start      # Start dev server (default: web)
npx expo start --ios      # iOS simulator
npx expo start --android # Android emulator
npm run lint        # ESLint via expo lint
```

## Architecture

- **Entry point**: `expo-router/entry` (configured in `package.json` main field)
- **Routing**: File-based routing in `app/` directory (Expo Router)
- **Framework**: Expo SDK 54 with React Native 0.81.5
- **Language**: TypeScript (strict mode enabled)
- **Testing**: No test framework configured

## Notes

- Uses React 19.1.0 and React Native 0.81.5 (recent versions)
- Path alias `@/*` maps to project root (configured in `tsconfig.json`)
- No metro config needed (Expo handles bundler internally)
- No pre-commit hooks or CI workflows configured
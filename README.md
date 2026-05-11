# CourseApp

A modular, scalable mobile application built with Expo and React Native, featuring a modern tech stack for rapid development and high performance.

## 🚀 Project Stage: Initial Setup
The project is currently in the **Foundation Phase**. 
- [x] Dependency installation & Version conflict resolution.
- [x] Modular folder structure implementation.
- [x] Core configuration (NativeWind, Expo Router, TanStack Query).
- [x] TypeScript environment setup for Tailwind.
- [ ] Feature implementation (Auth, Courses, etc.) - *In Progress*

## 🛠 Tech Stack
- **Framework**: [Expo](https://expo.dev/) (SDK 54)
- **Navigation**: [Expo Router](https://docs.expo.dev/router/introduction/) (File-based routing)
- **Styling**: [NativeWind](https://www.nativewind.dev/) (Tailwind CSS for React Native)
- **Data Fetching**: [TanStack Query v5](https://tanstack.com/query/latest) & [Axios](https://axios-http.com/)
- **Forms**: [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/)
- **Auth**: [Google Sign-In](https://github.com/react-native-google-signin/google-signin)
- **Storage**: [Expo Secure Store](https://docs.expo.dev/versions/latest/sdk/secure-store/)

## 📂 Project Structure
```text
CourseApp/
├── src/                  # ALL APPLICATION SOURCE
│   ├── app/              # Expo Router files (Routes & Screens)
│   ├── features/         # Feature-based modules (Domain Logic)
│   │   ├── auth/         # Auth feature (api, hooks, components)
│   │   └── courses/      # Courses feature (api, hooks, components)
│   ├── components/       # Shared UI Components
│   │   └── ui/           # Atomic UI components (Button, Input)
│   ├── lib/              # Shared Library Config (Axios, QueryClient)
│   ├── hooks/            # Shared Hooks
│   ├── styles/           # Global CSS / Tailwind
│   ├── types/            # Global Types
│   ├── utils/            # Shared Utilities
│   └── assets/           # App Assets (Icons, Images)
├── docs/                 # Documentation & Architecture
├── app.json              # Expo Configuration
└── tailwind.config.js    # Tailwind/NativeWind Config
```

## ⚙️ Setup Guide

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (LTS)
- [Expo Go](https://expo.dev/client) app on your mobile device OR an Emulator (Android Studio / Xcode).

### 2. Installation
Clone the repository and install dependencies:
```bash
npm install
```

### 3. Running the App
Start the development server:
```bash
npx expo start
```
- Install **Expo Go** on your phone.
- Scan the QR code. The app runs instantly on your device without needing Android Studio or Xcode locally.

## ☁️ Cloud Builds (Zero Android Studio)
This project is configured to use **EAS (Expo Application Services)** for cloud builds. You can generate `.apk` or `.ipa` files without installing heavy local tools.

### 1. Configure EAS
```bash
npm install -g eas-cli
eas login
```

### 2. Build for Testing (APK)
```bash
eas build --platform android --profile preview
```

### 3. Build for Production (AAB/IPA)
```bash
eas build --platform android --profile production
eas build --platform ios --profile production
```

## 📝 Configuration Notes
- **Tailwind**: Styles are managed via `src/styles/global.css` and configured in `tailwind.config.js`.
- **TypeScript**: If you see `className` errors in your IDE, ensure `nativewind-env.d.ts` is present and restart your TS Server. Aliases like `@lib/*` are configured in `tsconfig.json`.
- **API**: The global Axios instance is located in `src/lib/api.ts`. Update the `EXPO_PUBLIC_API_URL` in `.env` as needed.

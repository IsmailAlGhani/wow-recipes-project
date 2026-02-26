# WOM Project - Recipes App

A React Native mobile application for a Recipes platform. This project features Firebase Authentication, recipe browsing from an external API, and a dynamic dark/light theme system.

## 🚀 Features

- **Authentication**: Secure login and registration using Firebase Auth (Email/Password).
- **Recipe Browser**: Browse a collection of recipes fetched from an external API.
- **Recipe Details**: Detailed view for each recipe including ingredients, instructions, and nutritional information.
- **Theme System**: Global dark and light mode support with a toggle in the navigation header.
- **Modern State Management**: Uses Zustand for authentication and theme states.
- **Optimized Data Fetching**: Implements a resource-based fetching approach using React's `use` hook and caching.

## 🛠️ Tech Stack

- **Framework**: [React Native](https://reactnative.dev/) (CLI)
- **Language**: TypeScript
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Navigation**: [React Navigation 7](https://reactnavigation.org/)
- **API Client**: Axios
- **Backend Service**: Firebase (Authentication)
- **Storage**: AsyncStorage for local data persistence
- **Browser**: In-App Browser for external links
- **Styling**: React Native StyleSheet with dynamic theme tokens

## 📂 Project Structure

```text
src/
├── api/            # API services, Axios instance, and Firebase config
├── components/     # Reusable UI components
├── constants/      # App constants and Theme configurations
├── context/        # React Context (ThemeProvider)
├── hooks/          # Custom hooks
├── navigation/     # Navigation configuration
├── screens/        # Screen components
├── store/          # Zustand stores (Auth, Theme)
├── types/          # TypeScript type definitions
└── utils/          # Helper functions
```

## ⚙️ Setup & Installation

1. **Prerequisites**
   - Make sure you have completed the [React Native Environment Setup](https://reactnative.dev/docs/set-up-your-environment) guide.

2. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd womRecipes
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Configure Firebase**
   Update `src/api/firebaseConfig.ts` with your Firebase project credentials.

5. **iOS Setup (CocoaPods)**
   ```bash
   cd ios
   bundle install
   bundle exec pod install
   cd ..
   ```

6. **Run the application**
   ```bash
   # Start Metro bundler
   npm start

   # Run on Android
   npm run android

   # Run on iOS
   npm run ios
   ```

## 📦 Build & Release

### Android Bundle & APK Build

The project includes custom scripts for building production-ready Android applications:

1. **Create Android Bundle**
   ```bash
   npm run android-bundle
   ```
   This command creates the JavaScript bundle and assets for Android release build.

2. **Build Release APK**
   ```bash
   npm run build-apk
   ```
   This command runs the Android bundle creation and then builds the release APK using Gradle. The generated APK will be located in `android/app/build/outputs/apk/release/`.

## 🎨 Theme Customization

The theme system is defined in `src/constants/theme.ts`. You can easily customize colors for both light and dark modes by modifying the theme configuration. Components can consume these colors using the theme context.

## 📱 Development

- **Metro**: The JavaScript bundler for React Native
- **Fast Refresh**: Your app will automatically update when you save changes
- **Hot Reload**: Press `R` twice on Android or `R` on iOS Simulator to reload

## 🔧 Troubleshooting

If you encounter issues during setup or development, please refer to the [React Native Troubleshooting Guide](https://reactnative.dev/docs/troubleshooting).

## 📄 License

Private Project - All Rights Reserved.

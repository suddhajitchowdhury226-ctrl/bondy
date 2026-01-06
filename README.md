# Bondy App

A React Native mobile application built with Expo for connecting people and building meaningful relationships.

## Features

- 🔐 Phone number authentication with OTP verification
- 👥 Meet new people with animated profile cards
- 🔔 Push notification permissions
- 🎨 Beautiful gradient UI with dark theme
- 📱 Cross-platform (iOS & Android)

## Screenshots

- Login Screen with Bondy branding
- Meet New People screen with animated profiles
- Phone verification with country code
- OTP verification screen
- Notification permissions
- Main dashboard with stats

## Tech Stack

- **Framework**: React Native 0.81.5
- **UI Library**: React 19.1.0
- **Navigation**: React Navigation 6.x
- **Build Tool**: Expo SDK 54
- **State Management**: React Hooks
- **Styling**: StyleSheet, LinearGradient

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn
- Expo CLI
- Android Studio (for Android) or Xcode (for iOS)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/suddhajitchowdhury226-ctrl/bondy-app.git
   cd bondy-app
   ```

2. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Run on Android:
   ```bash
   npm run android
   ```

5. Run on iOS:
   ```bash
   npm run ios
   ```

## Building for Production

### Android APK

```bash
eas build --platform android --profile preview
```

### Android AAB (for Play Store)

```bash
eas build --platform android --profile production
```

## Project Structure

```
bondy-app/
├── src/
│   └── screens/
│       ├── LoginScreen.js
│       ├── MeetNewPeopleScreen.js
│       ├── PhoneVerificationScreen.js
│       ├── OTPVerificationScreen.js
│       ├── NotificationsScreen.js
│       └── BondyHomeScreen.js
├── assets/
│   ├── bondy-logo.png
│   ├── apple.png
│   ├── google.png
│   ├── facebook.png
│   └── notifiation-bell.png
├── App.js
├── app.json
└── package.json
```

## Environment Variables

Create a `.env` file (if needed for future API integration):

```env
API_URL=your_api_url
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is private and proprietary.

## Contact

Suddhajit Chowdhury - [@suddhajitchowdhury226-ctrl](https://github.com/suddhajitchowdhury226-ctrl)

Project Link: [https://github.com/suddhajitchowdhury226-ctrl/bondy-app](https://github.com/suddhajitchowdhury226-ctrl/bondy-app)

## Acknowledgments

- Expo team for the amazing framework
- React Navigation for seamless navigation
- Random User API for profile images

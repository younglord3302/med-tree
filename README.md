# Medical App

A cross-platform medical application built with React Native for Android and iOS, designed to manage patient records, appointments, and provide telemedicine features.

## Features

- **Patient Management**: Add, view, and delete patient records
- **Appointment Scheduling**: Schedule and manage appointments linked to patients
- **Health Records**: Placeholder for patient health record tracking
- **Telemedicine**: Placeholder for video consultations and remote care
- **Offline Support**: Basic offline data storage capabilities
- **Notifications**: Framework for push notifications (extensible)

## Technology Stack

- **React Native 0.76.1**: Cross-platform mobile development
- **TypeScript**: Type-safe JavaScript
- **React Navigation**: Navigation and routing
- **Zustand**: Lightweight state management
- **@react-native-picker/picker**: Native picker components

## Project Structure

```
MedicalApp/
├── src/
│   ├── screens/          # App screens/pages
│   │   ├── Home.tsx      # Dashboard screen
│   │   ├── Patients.tsx  # Patient management
│   │   ├── Appointments.tsx # Appointment scheduling
│   │   ├── Records.tsx   # Health records (placeholder)
│   │   ├── Telemedicine.tsx # Telemedicine (placeholder)
│   │   └── Profile.tsx   # User profile (placeholder)
│   ├── components/       # Reusable UI components
│   └── stores/          # Zustand state management
│       ├── patientStore.ts
│       └── appointmentStore.ts
├── android/             # Android native code
├── ios/                 # iOS native code
└── package.json         # Dependencies and scripts
```

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd MedicalApp
```

2. Install dependencies:
```bash
npm install
```

3. Set up React Native environment (follow [official guide](https://reactnative.dev/docs/environment-setup)):
   - Android: Android Studio with SDK
   - iOS: Xcode (macOS required)

## Running the App

### Android
```bash
npx react-native run-android
```

### iOS
```bash
npx react-native run-ios
```

### Metro Bundler (required background process)
```bash
npm start
```

## Usage

The app features a bottom tab navigator with the following sections:

1. **Home**: Dashboard with app overview
2. **Patients**: Manage patient records
3. **Appointments**: Schedule and view appointments
4. **Records**: Health record management (placeholder)
5. **Telemedicine**: Video calling features (placeholder)
6. **Profile**: User settings and information (placeholder)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Future Enhancements

- Authentication system (login/signup)
- Real backend integration (Node.js + MongoDB)
- Real-time notifications
- Advanced telemedicine (WebRTC integration)
- Offline data synchronization
- Health record attachments (images/docs)
- Calendar integration
- Push notifications
- Multilingual support

## Prerequisites

- Node.js >= 18
- Java JDK 11+ (for Android)
- Android Studio (for Android builds)
- Xcode (for iOS builds, macOS only)

## Troubleshooting

- **Android Build Issues**: Ensure Android SDK is properly configured
- **iOS Build Issues**: Make sure CocoaPods is installed and pods are updated
- **Metro Issues**: Clear Metro cache with `npx react-native start --reset-cache`

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Built with React Native
- Inspired by modern telemedicine solutions
- State management powered by Zustand
- Navigation handled by React Navigation

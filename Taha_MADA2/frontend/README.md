# E-Commerce Frontend

React Native Expo mobile application.

## Quick Start

```bash
# Install dependencies
npm install

# Start Expo development server
npx expo start

# Run on specific platform
npx expo start --android  # Android emulator
npx expo start --ios      # iOS simulator
npx expo start --web      # Web browser
```

## Configuration

### API URL Setup

Edit `src/config/api.js` to match your backend server:

```javascript
// For Android Emulator
const API_URL = 'http://10.0.2.2:3000/api';

// For iOS Simulator  
const API_URL = 'http://localhost:3000/api';

// For Physical Device (use your computer's IP)
const API_URL = 'http://192.168.1.100:3000/api';
```

**Find your IP address:**
- Windows: `ipconfig`
- Mac/Linux: `ifconfig` or `ip addr`

## Running the App

### On Physical Device
1. Install Expo Go app from App Store/Play Store
2. Run `npx expo start`
3. Scan QR code with Expo Go

### On Emulator
1. Start Android emulator or iOS simulator
2. Run `npx expo start`
3. Press `a` for Android or `i` for iOS

### On Web Browser
1. Run `npx expo start`
2. Press `w` to open in browser

## Project Structure

```
frontend/
├── src/
│   ├── screens/         # Screen components
│   ├── navigation/      # Navigation configuration
│   ├── context/         # React Context (Auth, Cart)
│   ├── services/        # API services
│   └── config/          # Configuration files
├── assets/              # Images and icons
├── App.js              # Root component
└── package.json        # Dependencies
```

## Screens

1. **Login/Register** - User authentication
2. **Home** - Product catalog with search
3. **Product Details** - Individual product view
4. **Category/Filter** - Browse by category and filters
5. **Cart** - Shopping cart management
6. **Checkout** - Order placement
7. **Order Confirmation** - Order success screen
8. **Profile** - User profile and order history

## Dependencies

- **expo** - Development platform
- **react-navigation** - Navigation library
- **react-native-paper** - UI components
- **axios** - HTTP client
- **@react-native-async-storage/async-storage** - Local storage
- **react-native-animatable** - Animations

## Troubleshooting

### Cannot connect to backend
- Check API URL in `src/config/api.js`
- Ensure backend server is running
- Verify firewall allows connections

### Metro bundler issues
```bash
# Clear cache and restart
npx expo start -c
```

### Module not found
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

### Platform specific issues
- **Android:** Ensure Android Studio and emulator are set up
- **iOS:** Ensure Xcode is installed (Mac only)

## Building for Production

```bash
# Install EAS CLI
npm install -g eas-cli

# Configure EAS
eas build:configure

# Build for Android
eas build --platform android

# Build for iOS
eas build --platform ios
```

## Features

- ✅ User authentication with JWT
- ✅ Product browsing and search
- ✅ Shopping cart management
- ✅ Order placement and tracking
- ✅ User profile management
- ✅ Category filtering
- ✅ Price and rating filters
- ✅ Smooth animations
- ✅ Responsive design

For more details, see the main README.md in the project root.


# 🏎️ Hot Wheels Scanner App

A React Native Expo app designed specifically for scanning and collecting Hot Wheels cars using barcode scanning, camera functionality, and photo management.

## ✨ Features

- **📱 Barcode Scanner**: Scan Hot Wheels car barcodes to quickly identify and catalog cars
- **📷 Camera Integration**: Take photos of your Hot Wheels cars directly in the app
- **🖼️ Photo Library**: Choose existing photos from your device's gallery
- **📋 Collection Management**: Keep track of all scanned cars with timestamps
- **🎨 Modern UI**: Beautiful, intuitive interface with Hot Wheels-inspired design
- **📱 Cross-Platform**: Works on both iOS and Android devices

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (macOS) or Android Emulator, or physical device with Expo Go app

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd hotwheels-scanner
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Run on your device:**
   - **iOS**: Press `i` in the terminal or scan the QR code with your camera app
   - **Android**: Press `a` in the terminal or scan the QR code with the Expo Go app
   - **Web**: Press `w` in the terminal

## 📱 How to Use

### Scanning Barcodes
1. Tap the **"📱 Scan Barcode"** button
2. Point your camera at a Hot Wheels car barcode
3. The app will automatically detect and scan the barcode
4. View the scanned car details in your collection

### Taking Photos
1. Tap the **"📷 Take Photo"** button
2. Use your device's camera to take a photo of a Hot Wheels car
3. The photo will be saved to your collection

### Choosing Photos
1. Tap the **"🖼️ Choose Photo"** button
2. Select an existing photo from your device's gallery
3. The photo will be added to your collection

### Viewing Your Collection
- All scanned cars are displayed in the main list
- Each car entry shows:
  - Car name/identifier
  - Barcode (if scanned)
  - Timestamp of when it was added
  - Photo (if available)

## 🔧 Permissions Required

The app requires the following permissions:
- **Camera**: For taking photos and scanning barcodes
- **Media Library**: For accessing and saving photos
- **Photo Library**: For selecting existing photos

## 🛠️ Technical Details

### Built With
- **React Native**: Cross-platform mobile app development
- **Expo**: Development platform and tools
- **expo-camera**: Camera functionality
- **expo-barcode-scanner**: Barcode scanning capabilities
- **expo-media-library**: Media file management
- **expo-image-picker**: Photo selection from gallery

### Project Structure
```
hotwheels-scanner/
├── App.js              # Main application component
├── package.json        # Dependencies and scripts
├── app.json           # Expo configuration
├── assets/            # Images and static files
└── README.md          # This file
```

## 🎯 Future Enhancements

Potential features to add:
- **Database Integration**: Store car data persistently
- **Car Details**: Fetch additional information from Hot Wheels API
- **Collection Statistics**: Track your collection size and value
- **Export/Import**: Backup and share your collection
- **Social Features**: Share your collection with other collectors
- **Offline Mode**: Work without internet connection

## 📱 Running on Physical Devices

### iOS
1. Install the **Expo Go** app from the App Store
2. Scan the QR code displayed in your terminal
3. The app will load on your device

### Android
1. Install the **Expo Go** app from Google Play Store
2. Open Expo Go and scan the QR code
3. The app will load on your device

## 🐛 Troubleshooting

### Common Issues
- **Camera not working**: Ensure camera permissions are granted
- **Barcode not scanning**: Make sure the barcode is well-lit and clearly visible
- **App crashes**: Try restarting the development server with `npm start`

### Getting Help
- Check the [Expo documentation](https://docs.expo.dev/)
- Visit the [React Native documentation](https://reactnative.dev/)
- Check the [Expo forums](https://forums.expo.dev/)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Happy Hot Wheels collecting! 🏎️✨**

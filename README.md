# 🛍️ React Native E-Commerce App  
**Assignment for Pallet | SDE I (React Native)**  

A fully functional e-commerce mobile app built using **React Native CLI** featuring product listing, cart management, barcode scanning, authentication, and offline data persistence.

---

## 🧩 Table of Contents
- [Architecture Overview](#architecture-overview)
- [Setup Instructions](#setup-instructions)
- [How to Run the App](#how-to-run-the-app)
- [Features Implemented](#features-implemented)
- [Screenshots / GIFs](#screenshots--gifs)
- [Packages Used with Justification](#packages-used-with-justification)
- [Folder Structure](#folder-structure)

---

## 🏗️ Architecture Overview

### 🔹 Tech Stack
- **React Native CLI** (not Expo)
- **State Management:** Zustand + MMKV for persistence
- **Authentication:** Google Sign-In (`@react-native-google-signin/google-signin`)
- **Networking:** Fetch API
- **Barcode Scanning:** VisionCamera v4 (`react-native-vision-camera`)
- **Navigation:** React Navigation (Stack + Bottom Tabs)
- **Storage:** MMKV (fast key-value storage for offline persistence)
- **UI Components:** React Native Core Components (FlatList, Modal, etc.)

---

### 🔹 App Architecture

src/
│
├── api/
│ └── productService.js # API calls for product fetching
│
├── components/
│ ├── ProductCard.js # Product grid cards
│ ├── FloatingCartButton.js # Cart shortcut button
│ └── SkeletonGrid.js # Loading skeleton placeholder
│
├── navigation/
│ └── AppNavigator.js # Stack + Bottom Tabs setup
│
├── screens/
│ ├── LoginScreen.js # Google Sign-In
│ ├── ProductListScreen.js # Product grid, pagination, search
│ ├── ProductDetailsScreen.js # Carousel + zoom + add to cart
│ ├── CartScreen.js # Cart management & checkout mock
│ ├── BarcodeScannerScreen.js # VisionCamera QR/Barcode scanner
│ └── ProfileScreen.js # Logout + profile info
│
└── stores/
└── useCartStore.js # Zustand + MMKV cart persistence
└── useProductStore.js # Zustand 


---

## ⚙️ Setup Instructions

### 1️⃣ Prerequisites
- Node.js ≥ 18  
- Android Studio (or a physical Android device)  
- JDK 17  
- React Native CLI configured  
- Google Cloud project for OAuth client (for Google Sign-In)

### 2️⃣ Clone the repository
```bash
git clone https://github.com/<your-username>/react-native-ecommerce.git
cd react-native-ecommerce
```
3️⃣ Install dependencies
yarn install

4️⃣ Link native dependencies (only for CLI)
npx pod-install ios  # if building for iOS
npx react-native link react-native-vector-icons

5️⃣ Configure Google Sign-In

Go to Google Cloud Console → Credentials → OAuth Client IDs

Create a Web Client ID

Replace it in LoginScreen.js:

GoogleSignin.configure({
  webClientId: '<YOUR_WEB_CLIENT_ID>',
  offlineAccess: true,
});

▶️ How to Run the App
On Android:
npx react-native run-android

On iOS:
npx react-native run-ios


Then:

Sign in using your Google Account

Explore products on the Home tab

Add products to the cart

Scan barcodes from the Scanner tab

View your profile and logout

🌟 Features Implemented
Feature	Description
🔐 Login with Google	Secure OAuth via @react-native-google-signin/google-signin
🏠 Product Listing Screen	Grid layout (2 columns), infinite scroll, pull-to-refresh, debounced search
🛒 Cart Management	Add, remove, update quantity, apply coupon mock, price breakdown
💾 Persistent Cart	Cart stored in MMKV, remains after app restart
📷 Barcode Scanner	react-native-vision-camera v4 with permission handling and flashlight toggle
🖼 Product Details	Image carousel with pinch-to-zoom, share button, quantity selector
🧱 Skeleton Loading	Smooth placeholder animations during API fetch
🔍 Debounced Search	Efficient product search with delayed API calls
📱 Bottom Navigation	Tabs: Home, Scanner, Profile
👤 Profile Screen	Display profile info + Logout button

📦 Packages Used with Justification
Package	Purpose	Reason
@react-navigation/native	App navigation	Core navigation library
@react-navigation/stack	Stack navigation	For inner screens
@react-navigation/bottom-tabs	Tab navigation	For Home / Scanner / Profile tabs
@react-native-google-signin/google-signin	Google OAuth	Required for login
react-native-mmkv	Local storage	Faster and secure than AsyncStorage
zustand	Global state	Simple and lightweight state management
lodash.debounce	Debounced search	Prevents API spam while typing
react-native-vision-camera	Camera + barcode scanner	High-performance camera framework
react-native-vector-icons	Tab icons	Beautiful scalable icons
react-native-image-viewing	Zoomable image viewer	For product image zoom
react-native-linear-gradient (optional)	Shimmer animation	For skeleton loading
react-native-reanimated (optional)	Smooth transitions	For animations
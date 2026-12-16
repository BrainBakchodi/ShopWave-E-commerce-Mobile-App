# ShopWave — Module 05: Advanced Mobile Development

ShopWave is a React Native / Expo mobile storefront prototype that demonstrates advanced mobile development concepts from the Module 05 brief.

## Implemented objectives

1. **Advanced state management:** Zustand store manages cart lines, quantities, favorites, subtotal and cart count; product search and category filtering use memoized derived data.
2. **Notifications and device permissions:** local notification scheduling; runtime permission requests for location, camera and photo library.
3. **Device hardware APIs:** foreground location coordinates, camera capture and gallery image selection.
4. **Feature-rich application:** sample e-commerce storefront with product categories, search, favorites, cart quantity controls and a demo checkout.
5. **Error handling and performance:** async operations use try/catch and permission-denial states; FlatList renders product grids efficiently; `useMemo` avoids unnecessary filtering; components are separated by responsibility.

## Requirements

- Node.js LTS and npm
- Expo Go on a compatible Android/iOS device
- For native builds: Android Studio / Xcode as appropriate, or EAS Build

## Run locally

```bash
npm install
npx expo start
```

Scan the QR code using Expo Go. Use `npm run android` or `npm run ios` if you have a configured emulator/simulator.

## Device feature testing

Use a physical phone for the most reliable hardware testing.

- Open **Device** tab and tap **Request location** to request foreground location permission and read coordinates.
- Tap **Choose image** to request photo library permission and select an image.
- Tap **Take photo** to request camera permission and capture an image.
- Tap **Send test notification** to request notification permission and schedule a local notification.

If a user denies a permission, the app shows a helpful status or alert. The app does not request permissions on launch.

## State management

`src/store/useShopStore.ts` contains the Zustand store. It is the single source of truth for cart and favorites. Screens subscribe to only the state slices they need. Cart totals are derived from cart data instead of stored separately, reducing the risk of inconsistent state.

## Build configurations

`eas.json` includes development, preview and production build profiles. To create a native build, install and configure EAS CLI, sign in, and run:

```bash
npm install -g eas-cli
eas login
eas build:configure
eas build --profile preview --platform android
```

## Important limitations

- This is an educational prototype. Checkout is simulated; there is no payment gateway, server-side order processing, or inventory backend.
- Product catalog is local sample data.
- Location is requested only while the app is in use; background location is not implemented.
- Notification feature schedules a local notification on the device; remote push delivery and push tokens are not implemented.
- Selected photo URI is held in app state for demonstration; it is not uploaded to cloud storage.
- Camera, location and notifications should be tested on a physical device. Web support for native features is limited.

## Suggested GitHub repository

`ShopWave-Advanced-Mobile-Development`

Do not commit real credentials or signing keys.

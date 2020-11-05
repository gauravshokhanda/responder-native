import { NativeEventEmitter } from 'react-native';

import Kontakt, { KontaktModule } from 'react-native-kontaktio';
export const { connect, init: initialize, startDiscovery, startScanning } = Kontakt;

export const iosEmitter = new NativeEventEmitter(KontaktModule);

/**
 * Android Marshmallow (6.0) and above need to ask the user to grant certain permissions.
 * This function does just that.
 */
// const requestLocationPermission = async () => {
//   try {
//     const granted = await PermissionsAndroid.request(
//       PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION,
//       {
//         title: 'Location Permission',
//         message:
//           'This example app needs to access your location in order to use bluetooth beacons.',
//         buttonNeutral: 'Ask Me Later',
//         buttonNegative: 'Cancel',
//         buttonPositive: 'OK',
//       },
//     );
//     if (granted === PermissionsAndroid.RESULTS.GRANTED) {
//       return true;
//     } else {
//       // permission denied
//       return false;
//     }
//   } catch (err) {
//     console.warn(err);
//     return false;
//   }
// };

// export const beaconSetup = async () => {
//   if (isAndroid) {
//     // Android
//     const granted = await requestLocationPermission();
//     if (granted) {
//       await connect();
//       await startScanning();
//     } else {
//       Alert.alert(
//         'Permission error',
//         'Location permission not granted. Cannot scan for beacons',
//         [{ text: 'OK', onPress: () => console.log('OK Pressed') }],
//         { cancelable: false },
//       );
//     }
//   } else {
//     // iOS
//     await init();
//     await startDiscovery();
//   }

//   // Add beacon listener
//   if (isAndroid) {
//     DeviceEventEmitter.addListener(
//       'beaconsDidUpdate',
//       ({ beacons, region }) => {
//         console.log('beaconsDidUpdate', beacons, region);
//       },
//     );
//   } else {
//     kontaktEmitter.addListener('didDiscoverDevices', ({ beacons }) => {
//       console.log('didDiscoverDevices', beacons);
//     });
//   }
// };

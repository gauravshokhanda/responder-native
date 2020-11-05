import { Alert, DeviceEventEmitter } from 'react-native';
import { Platform, PermissionsAndroid } from 'react-native';
import { IBeaconHandler, BeaconListener } from './beacons.type';
import { connect, initialize, startDiscovery, startScanning, iosEmitter } from './kontaktio';

const isAndroid = Platform.OS === 'android';

/**
 * Android Marshmallow (6.0) and above need to ask the user to grant certain permissions.
 * This function does just that.
 */
const requestLocationPermission = async () => {
    try {
        const granted = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION, {
            title: 'Location Permission',
            message: 'This example app needs to access your location in order to use bluetooth beacons.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
        });
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
            return true;
        } else {
            // permission denied
            return false;
        }
    } catch (err) {
        console.warn(err);
        return false;
    }
};

export class BeaconHandler implements IBeaconHandler {
    listener: BeaconListener | undefined;
    constructor() {}

    init = async () => {
        if (isAndroid) {
            // Android
            const granted = await requestLocationPermission();
            console.log('granted: ', granted);
            if (granted) {
                try {
                    await connect();
                } catch (e) {
                    console.log('connect failed');
                    console.log(e);
                }
            } else {
                Alert.alert('Permission error', 'Location permission not granted. Cannot scan for beacons', [{ text: 'OK', onPress: () => console.log('OK Pressed') }], {
                    cancelable: false,
                });
            }
        } else {
            // iOS
            await initialize();
        }
    };

    start = async () => {
        if (isAndroid) {
            await startScanning();
        } else {
            await startDiscovery();
        }
    };

    stop = () => {
        if (!this.listener) {
            return;
        }

        if (isAndroid) {
            DeviceEventEmitter.removeListener(
                'beaconsDidUpdate',
                // ({ beacons, region }) => {
                //   console.log('beaconsDidUpdate', beacons, region);
                // },
                this.listener,
            );
        } else {
            iosEmitter.removeListener(
                'didDiscoverDevices',
                // ({ beacons }) => {
                //   console.log('didDiscoverDevices', beacons);
                // },
                this.listener,
            );
        }
    };

    addEventListener = (listener: BeaconListener) => {
        // Add beacon listener
        this.listener = listener;
        if (!this.listener) {
            return;
        }

        if (isAndroid) {
            DeviceEventEmitter.addListener(
                'beaconsDidUpdate',
                // ({ beacons, region }) => {
                //   console.log('beaconsDidUpdate', beacons, region);
                // },
                this.listener,
            );
        } else {
            iosEmitter.addListener(
                'didDiscoverDevices',
                // ({ beacons }) => {
                //   console.log('didDiscoverDevices', beacons);
                // },
                this.listener,
            );
        }
    };
}

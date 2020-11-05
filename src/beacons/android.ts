import { DeviceEventEmitter, PermissionsAndroid } from 'react-native';
import Beacons from 'react-native-beacons-manager';
import { IBeaconHandler, BeaconListener } from './beacons.type';

const checkPermissions = async () => {
    try {
        const granted = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION, {
            title: 'Location Permission',
            message: 'Activeev needs to access your location.',
            buttonPositive: 'Yes',
        });
        console.log('here', granted);
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
            console.log('Location Permitted');
            return true;
        } else {
            console.log('Location permission denied');
        }
    } catch (err) {
        console.warn(err);
    }
    return false;
};

export class AndroidBeacons implements IBeaconHandler {
    region: string;
    uuid: string;
    listener: BeaconListener | undefined;

    constructor(region: string) {
        this.region = region;
        this.uuid = '5A4BCFCE-174E-4BAC-A814-092E77F6B7E5';
        this.listener = undefined;
    }

    init = async () => {
        // Tells the library to detect iBeacons
        if (!(await checkPermissions())) {
            return;
        }
        Beacons.detectIBeacons();
        Beacons.detectAltBeacons();
        Beacons.detectEstimotes();
        Beacons.detectEddystoneTLM();
        Beacons.detectEddystoneUID();
        Beacons.detectEddystoneURL();
        console.log(await Beacons.getMonitoredRegions());

        // Start detecting all iBeacons in the nearby
        await this.start();

        return;
    };

    start = async () => {
        try {
            await Beacons.startRangingBeaconsInRegion(this.region, this.uuid);
            console.log('Beacons ranging started succesfully!');
        } catch (err) {
            console.log(`Beacons ranging not started, error: ${err}`);
        }
    };

    addEventListener = (listener: BeaconListener) => {
        // Print a log of the detected iBeacons (1 per second)
        this.listener = listener;
        return DeviceEventEmitter.addListener('beaconsDidRange', this.listener);
    };

    stop = async () => {
        try {
            await Beacons.stopRangingBeaconsInRegion(this.region, this.uuid);
            if (this.listener) {
                DeviceEventEmitter.removeListener('beaconsDidRange', this.listener);
            }
            console.log('Beacons ranging stopped succesfully!');
        } catch (err) {
            console.log(`Beacons ranging not stopped, error: ${err}`);
        }
    };
}

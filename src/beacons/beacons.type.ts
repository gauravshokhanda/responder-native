export type BeaconListener = (data: BeaconData) => void;

export interface IBeaconHandler {
    init: () => Promise<void>;
    addEventListener: (listener: BeaconListener) => void;
    start: () => void;
    stop: () => void;
}

// type BeaconData = any;

export interface BeaconRegion {
    identifier: string;
    uuid: string;
}

export interface Beacon {
    accuracy: number;
    address: string;
    uuid: string;
    major: string;
    minor: string;
    rssi: number;
    proximity: 'unknown' | 'far' | 'near' | 'immediate';
}
export interface BeaconData {
    identifier: string;
    uuid: string;
    beacons: Beacon[];
}

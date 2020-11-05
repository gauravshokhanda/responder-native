import { Feeling, FindStringContact, FindStringLocation, Going, IncidentReport, IncidentTip, Location, Tip, User, WhitelistContact } from './types';

export enum ResStatus {
    success = 'success',
    error = 'error',
}

export type Request<T = {}> = {
    contactID: string;
    token: string;
    beacon: string;
    latitude: number;
    longitude: number;
    wifi: string;
    device: string;
    ipaddress: string;
} & T;

export type Response<T = {}> = { [index: string]: any } & (({ status: 'success' } & T) | { status: 'error'; message?: string });

export type LoginReq = {
    schoolID: string;
    login: string;
    password: string;
};

export type LoginRes = Response<User>;

export type LogoutReq = undefined;

export type LogoutRes = Response<{}>;

export type WhitelistReq = undefined;

export type WhitelistRes = Response<{
    internalCommsID: string;
    internalEmail: string;
    contacts: WhitelistContact[];
}>;

export type CheckInListReq = undefined;

export type CheckInListRes = Response<{ feelings: Feeling[]; goings: Going[] }>;

export type CheckInReq = {
    feelingID: string;
    goingID: string;
    checkInLevel: string;
    checkInDescription: string;
};

export type CheckInRes = Response<{}>;

export type StaffReportReq = {
    studentID: string;
    feelingID: string;
    goingID: string;
    staffReportLevel: string;
    staffReportDescription: string;
};

export type StaffReportRes = Response<{}>;

export type TipListReq = undefined;

export type TipListRes = Response<{
    tipTypes: Tip[];
}>;

export type TipReq = {
    contact: string;
    tipTypeID: string;
    tipLevel: string;
    isSecret: string;
    tipDescription: string;
};

export type TipRes = Response<{}>;

export type FindStringReq = {
    searchFor: 'contact' | 'location';
    textString: string;
};

export type FindStringRes = Response<{
    contacts?: FindStringContact[];
    locations?: FindStringLocation[];
}>;

export type LocationListReq = undefined;

export type LocationListRes = Response<{
    locations: Location[];
}>;

export type IncidentListTipReq = {
    lookupID?: string;
    locationID?: string;
    openOrAll: 'open' | 'all';
    timeFilter: string;
};

export type IncidentListTipRes = Response<{
    incidents: IncidentTip[];
}>;

export type IncidentListReportReq = {
    lookupID?: string;
    locationID?: string;
    openOrAll: 'open' | 'all';
    timeFilter: string;
};

export type IncidentListReportRes = Response<{
    incidents: IncidentReport[];
}>;

export type IncidentListCheckInReq = {
    lookupID?: string;
    locationID?: string;
    openOrAll: 'open' | 'all';
    timeFilter: string;
};

export type IncidentListCheckInRes = Response<{
    incidents: IncidentReport[];
}>;

export type IncidentsOpenReq = undefined;

export type IncidentsOpenRes = Response<{
    checkins: string;
    tips: string;
    reports: string;
}>;

export type IncidentClosedReq = {
    incidentID: string;
};

export type IncidentClosedRes = Response<{}>;

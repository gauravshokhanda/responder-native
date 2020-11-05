import axios, { AxiosResponse } from 'axios';
import {
    CheckInListReq,
    CheckInListRes,
    CheckInReq,
    CheckInRes,
    FindStringReq,
    IncidentClosedReq,
    IncidentClosedRes,
    IncidentListCheckInReq,
    IncidentListCheckInRes,
    IncidentListReportReq,
    IncidentListReportRes,
    IncidentListTipReq,
    IncidentListTipRes,
    IncidentsOpenReq,
    IncidentsOpenRes,
    LocationListReq,
    LocationListRes,
    LoginReq,
    LoginRes,
    LogoutReq,
    LogoutRes,
    StaffReportReq,
    StaffReportRes,
    TipListReq,
    TipListRes,
    TipReq,
    TipRes,
    WhitelistReq,
    WhitelistRes,
} from '../types/api.types';
import { REACT_APP_APIS } from '@env';
import { Response } from '../types/api.types';
import { userStateRef } from '../contexts/user/user.context';

const createAxios = () => {
    const api = axios.create({
        baseURL: REACT_APP_APIS,
        headers: {
            'Content-type': 'application/json',
        },
    });
    return api;
};

const createReq = () => {
    return {
        contactID: userStateRef.current?.user?.contactID,
        token: userStateRef.current?.user?.token,
        beacon: '12345678',
        latitude: '12.789456123',
        longitude: '-15.123456',
        wifi: 'test',
        device: 'My Phone',
        ipaddress: '100.150.121.140',
    };
};

async function runAxios<T extends Response<unknown>>(mode: string, req?: unknown & {}): Promise<Response<T>> {
    const axs = createAxios();
    try {
        const res: AxiosResponse<T> = await axs({ params: { mode }, method: 'POST', data: { ...createReq(), ...req } });
        if (res.status === 200 || res.status === 201) {
            return res.data;
        } else {
            return { status: 'error' };
        }
    } catch (e) {
        console.log(e);
        return { status: 'error' };
    }
}

export const login = (cred: LoginReq) => runAxios<LoginRes>('login', cred);

export const logout = (req: LogoutReq) => runAxios<LogoutRes>('logout', req);

export const checkin = (req: CheckInReq) => runAxios<CheckInRes>('checkIn', req);

export const sendTip = (req: TipReq) => runAxios<TipRes>('tip', req);

export const getWhiteList = (req?: WhitelistReq) => runAxios<WhitelistRes>('whiteList', req);

export const getCheckInList = (req?: CheckInListReq) => runAxios<CheckInListRes>('checkInList', req);

export const getStaffReport = (req: StaffReportReq) => runAxios<StaffReportRes>('staffReport', req);

export const getTipList = (req?: TipListReq) => runAxios<TipListRes>('tipList', req);

// export const findString = (req: FindStringReq)

export const getLocationList = (req?: LocationListReq) => runAxios<LocationListRes>('locationList', req);

export const getIncidentListTip = (req: IncidentListTipReq) => runAxios<IncidentListTipRes>('incidentListTip', req);

export const getIncidentListReport = (req: IncidentListReportReq) => runAxios<IncidentListReportRes>('incidentListReport', req);

export const getIncidentListCheckIn = (req: IncidentListCheckInReq) => runAxios<IncidentListCheckInRes>('incidentListCheckIn', req);

export const getIncidentsOpen = (req?: IncidentsOpenReq) => runAxios<IncidentsOpenRes>('incidentsOpen', req);

export const getIncidentsClosed = (req: IncidentClosedReq) => runAxios<IncidentClosedRes>('incidentClosed', req);

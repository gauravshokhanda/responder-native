import { Feeling, Going } from '../../types/types';
import { IAction } from '../store.types';

export interface CheckInForm {
    feeling?: Feeling;
    level?: number;
    going?: Going;
    desc?: string;
}

export interface AppState {
    checkin: CheckInForm;
    headerCollapsable?: boolean;
}

export enum AppActions {
    checkIn = 'checkIn',
    headerCollapsable = 'headerCollapsable',
}

export interface AppAction extends IAction {}

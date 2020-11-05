import { Feeling, Going, Location } from '../../types/types';
import { Data, IAction } from '../store.types';

export interface AppDataState {
    locations: Data<Location[]>;
    feelings: Data<Feeling[]>;
    goings: Data<Going[]>;
}

export interface AppDataAction extends IAction {}

export enum AppDataActions {
    locations = 'locations',
    feelings = 'feelings',
    goings = 'goings',
}

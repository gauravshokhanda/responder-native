import { getCheckInList, getLocationList } from '../../api/api';
import { Middleware } from '../../hooks/enhancereducer.hook';
import { LocationListRes, Response } from '../../types/api.types';
import { LoadStep } from '../store.types';
import { AppDataAction, AppDataActions, AppDataState } from './appdata.types';

const createFetchMW = <T extends Response>(type: AppDataActions, fetch: (req?: any) => Promise<T>, key: string): Middleware<AppDataState, AppDataAction> => (state, dispatch) => (
    next,
) => (action) => {
    if (action.type === type) {
        const handleGet = async () => {
            dispatch({ type, loadStep: LoadStep.loading, payload: true });
            const data = await fetch();
            if (data) {
                dispatch({ type, loadStep: LoadStep.set, payload: data[key] });
            }
            dispatch({ type, loadStep: LoadStep.loading, payload: false });
        };
        if (action.loadStep === LoadStep.get || (action.loadStep === LoadStep.check && !state[type].data.length)) {
            handleGet();
        }
    }
    return next(action);
};

export const mwLocations = createFetchMW<LocationListRes>(AppDataActions.locations, getLocationList, 'locations');

export const mwCheckinLists: Middleware<AppDataState, AppDataAction> = (state, dispatch) => (next) => (action) => {
    if (action.type === AppDataActions.feelings || action.type === AppDataActions.goings) {
        const handleGet = async () => {
            dispatch({ type: action.type, loadStep: LoadStep.loading, payload: true });
            const data = await getCheckInList();
            if (data) {
                dispatch({ type: action.type, loadStep: LoadStep.set, payload: data[action.type] });
            }
            dispatch({ type: action.type, loadStep: LoadStep.loading, payload: false });
        };
        if (action.loadStep === LoadStep.get || (action.loadStep === LoadStep.check && !state[action.type].data.length)) {
            handleGet();
        }
    }

    return next(action);
};

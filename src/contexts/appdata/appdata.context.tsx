import React, { useContext, useEffect, Dispatch } from 'react';
import { IAction, LoadStep } from '../store.types';
import { logger } from '../store.helpers';

import { useEnhancedReducer } from '../../hooks/enhancereducer.hook';
import { logout } from '../../api/api';
import { loginFromStorage, userLogin } from '../user/user.functions';
import { AppDataState, AppDataActions } from './appdata.types';
import { mwCheckinLists, mwLocations } from './appdata.function';

const initialState: AppDataState = {
    locations: { data: [] },
    goings: { data: [] },
    feelings: { data: [] },
};

const reducer = (state: AppDataState, action: IAction): AppDataState => {
    const newState = { ...state };
    switch (action.type) {
        case AppDataActions.locations:
        case AppDataActions.goings:
        case AppDataActions.feelings:
            switch (action.loadStep) {
                case LoadStep.loading:
                    newState[action.type] = { ...newState[action.type] } as any;
                    newState[action.type].loading = action.payload;
                    break;
                case LoadStep.set:
                    if (!action.payload) return state;
                    newState[action.type] = { ...newState[action.type] } as any;
                    newState[action.type].data = action.payload;
                    break;
                default:
                    break;
            }
            break;
        default:
            return state;
    }
    return newState;
};

export const AppDataStateContext: any = React.createContext({});
export const AppDataDispatchContext: any = React.createContext({});
export const AppDataStateRefContext: any = React.createContext({});

export const useAppDataState = (): AppDataState => useContext(AppDataStateContext);
export const useAppDataDispatch = (): Dispatch<IAction> => useContext(AppDataDispatchContext);
export const useAppDataStateRef = (): React.MutableRefObject<AppDataState> => useContext(AppDataStateRefContext);

const middleware = [logger('AppData'), mwLocations, mwCheckinLists];

export const userStateRef: React.MutableRefObject<AppDataState | undefined> = { current: undefined };

export const AppDataProvider: React.FC = ({ children }) => {
    const [state, dispatch, stateRef] = useEnhancedReducer(reducer, initialState, undefined, middleware);
    userStateRef.current = state;

    return (
        <AppDataStateContext.Provider value={state}>
            <AppDataDispatchContext.Provider value={dispatch}>
                <AppDataStateRefContext.Provider value={stateRef}>{children}</AppDataStateRefContext.Provider>
            </AppDataDispatchContext.Provider>
        </AppDataStateContext.Provider>
    );
};

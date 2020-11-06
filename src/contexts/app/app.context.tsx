import React, { useContext, Dispatch } from 'react';
import { IAction } from '../store.types';
import { logger } from '../store.helpers';

import { useEnhancedReducer } from '../../hooks/enhancereducer.hook';
import { AppActions, AppState } from './app.type';

const initialState: AppState = {
    checkin: {},
};

const reducer = (state: AppState, action: IAction): AppState => {
    const newState = action.storeOnly ? state : { ...state };
    switch (action.type) {
        case AppActions.checkIn:
            newState.checkin = { ...newState.checkin, ...action.payload };
            break;
        case AppActions.headerCollapsable:
            newState[action.type] = action.payload;
            break;
        default:
            return state;
    }
    return newState;
};

export const AppStateContext: any = React.createContext({});
export const AppDispatchContext: any = React.createContext({});
export const AppStateRefContext: any = React.createContext({});

export const useAppState = (): AppState => useContext(AppStateContext);
export const useAppDispatch = (): Dispatch<IAction> => useContext(AppDispatchContext);
export const useAppStateRef = (): React.MutableRefObject<AppState> => useContext(AppStateRefContext);

const middleware = [logger('App')];

export const userStateRef: React.MutableRefObject<AppState | undefined> = { current: undefined };

export const AppProvider: React.FC = ({ children }) => {
    const [state, dispatch, stateRef] = useEnhancedReducer(reducer, initialState, undefined, middleware);
    userStateRef.current = state;

    return (
        <AppStateContext.Provider value={state}>
            <AppDispatchContext.Provider value={dispatch}>
                <AppStateRefContext.Provider value={stateRef}>{children}</AppStateRefContext.Provider>
            </AppDispatchContext.Provider>
        </AppStateContext.Provider>
    );
};

import React, { useContext, useEffect, Dispatch } from 'react';
import { IAction } from '../store.types';
import { IUserState, UserActions } from './usercontext.type';
import { logger } from '../store.helpers';

import { useEnhancedReducer } from '../../hooks/enhancereducer.hook';
import { loginFromStorage, logout, userLogin } from './user.functions';

const initialState: IUserState = {
    user: null,
    loginError: false,
};

const reducer = (state: IUserState, action: IAction): IUserState => {
    const newState = { ...state };
    switch (action.type) {
        case UserActions.user:
            newState.user = JSON.parse(action.payload);
            newState.loginError = false;
            break;
        case UserActions.loginError:
            newState.loginError = action.payload;
            break;
        default:
            return state;
    }
    return newState;
};

export const UserStateContext: any = React.createContext({});
export const UserDispatchContext: any = React.createContext({});
export const UserStateRefContext: any = React.createContext({});

export const useUserState = (): IUserState => useContext(UserStateContext);
export const useUserDispatch = (): Dispatch<IAction> => useContext(UserDispatchContext);
export const useUserStateRef = (): React.MutableRefObject<IUserState> => useContext(UserStateRefContext);

const middleware = [logger('User'), loginFromStorage, userLogin, logout];

export const userStateRef: React.MutableRefObject<IUserState | undefined> = { current: undefined };

export const UserProvider: React.FC = ({ children }) => {
    const [state, dispatch, stateRef] = useEnhancedReducer(reducer, initialState, undefined, middleware);
    userStateRef.current = state;

    useEffect(() => {
        dispatch({ type: UserActions.loginFromStorage });
    }, [dispatch]);

    return (
        <UserStateContext.Provider value={state}>
            <UserDispatchContext.Provider value={dispatch}>
                <UserStateRefContext.Provider value={stateRef}>{children}</UserStateRefContext.Provider>
            </UserDispatchContext.Provider>
        </UserStateContext.Provider>
    );
};

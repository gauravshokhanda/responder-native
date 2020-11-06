import { Middleware } from '../../hooks/enhancereducer.hook';
import { IUserState, UserActions } from './usercontext.type';
import { IAction } from '../store.types';
import { login } from '../../api/api';
import { StorageKeys } from '../../types/app';
import { User } from '../../types/types';
import { ResStatus } from '../../types/api.types';
import AsyncStorage from '@react-native-community/async-storage';

export const getStoredUser = async () => {
    try {
        const user = await AsyncStorage.getItem(StorageKeys.user);
        if (user) {
            return JSON.parse(user);
        }
    } catch (err) {
        console.log('Error getting stored user');
    }
    return null;
};

const setStoredUser = async (user: User) => {
    try {
        return await AsyncStorage.setItem(StorageKeys.user, JSON.stringify(user));
    } catch (error) {
        console.log('Error setting stored user');
    }
    return;
};

const clearStoredUser = async () => {
    try {
        return await AsyncStorage.removeItem(StorageKeys.user);
    } catch (error) {
        console.log('Error removing stored user');
    }
    return;
};

export const userLogin: Middleware<IUserState, IAction> = (state, dispatch) => (next) => (action) => {
    if (action.type === UserActions.login) {
        if (action.payload.login && action.payload.password) {
            (async () => {
                const res = await login({ schoolID: '1', ...action.payload });
                // console.log(res);
                if (res?.status === ResStatus.success) {
                    const { status, ...user } = res;
                    await setStoredUser(user);
                    dispatch({ type: UserActions.user, payload: user });
                } else {
                    dispatch({ type: UserActions.loginError, payload: true });
                }
            })();
        }
    }
    return next(action);
};

export const loginFromStorage: Middleware<IUserState, IAction> = (state, dispatch) => (next) => (action) => {
    if (action.type === UserActions.loginFromStorage) {
        (async () => {
            const user = await AsyncStorage.getItem(StorageKeys.user);
            if (user) {
                dispatch({ type: UserActions.user, payload: JSON.parse(user) });
            }
        })();
    }
    return next(action);
};

export const logout: Middleware<IUserState, IAction> = (state, dispatch) => (next) => (action) => {
    if (action.type === UserActions.logout) {
        (async () => {
            try {
                await clearStoredUser();
                dispatch({ type: UserActions.user, payload: null });
            } catch (error) {
                console.log('Error removing stored user');
            }
        })();
    }
    return next(action);
};

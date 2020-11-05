import { User } from '../../types/types';

export interface IUserState {
    user: User | null;
    loginError: boolean;
}

export enum UserActions {
    login = 'login',
    logout = 'logout',
    loginFromStorage = 'loginFromStorage',
    user = 'user',
    loginError = 'loginError',
}

export enum TokenValidation {
    valid = 'valid',
    invalid = 'invalid',
    exp = 'exp',
}

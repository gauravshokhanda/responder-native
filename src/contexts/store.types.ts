export interface IAction {
    type: string;
    payload?: any;
    loadStep?: LoadStep;
    storeOnly?: boolean;
}

export interface Data<T> {
    data: T;
    loading?: boolean;
}

export enum LoadStep {
    check = 'check',
    get = 'get',
    loading = 'loading',
    set = 'set',
}

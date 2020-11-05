export enum Screens {
    Login = '/Login',
    Home = '/Home',
    Test = '/Test',
}

export type RootStackParamList = {
    [Screens.Login]: undefined;
    [Screens.Home]: undefined;
    [Screens.Test]: undefined;
};

export enum HomeScreens {
    Checkin = '/Checkin',
    Tips = '/Tips',
    Reports = '/Reports',
}

export type HomeStackParamList = {
    [HomeScreens.Checkin]: undefined;
    [HomeScreens.Tips]: undefined;
    [HomeScreens.Reports]: undefined;
};

/**
 * @format
 */
import 'react-native-gesture-handler';
import React from 'react';

import { NativeRouter, Route, Redirect, RouteProps, Switch } from 'react-router-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StyleProvider, Container } from 'native-base';
import getTheme from './native-base-theme/components';
import material from './native-base-theme/variables/material';
import { HomeScreen } from './src/screens/home.screen';
import { Screens } from './src/types/nav.types';
import { useUserState, UserProvider } from './src/contexts/user/user.context';
import { LoginScreen } from './src/screens/login.screen';
import { AppDataProvider } from './src/contexts/appdata/appdata.context';
import { AppProvider } from './src/contexts/app/app.context';

const App: React.FC = () => (
    <StyleProvider style={getTheme(material)}>
        <UserProvider>
            <NativeRouter>
                <AppComponents />
            </NativeRouter>
        </UserProvider>
    </StyleProvider>
);

const AppComponents = () => {
    const userState = useUserState();

    return (
        <Container>
            <SafeAreaProvider>
                <Switch>
                    <Route path={Screens.Login} exact component={userState.user ? () => <Redirect to={Screens.Home} /> : LoginScreen} />
                    <PrivateRoute path="/">
                        <AppDataProvider>
                            <AppProvider>
                                <Switch>
                                    <Route path="/" exact component={() => <Redirect to={Screens.Home} />} />
                                    <Route path={Screens.Home} component={HomeScreen} />
                                </Switch>
                            </AppProvider>
                        </AppDataProvider>
                    </PrivateRoute>
                </Switch>
            </SafeAreaProvider>
        </Container>
    );
};

const PrivateRoute: React.FC<RouteProps> = ({ children, ...props }) => {
    const userState = useUserState();

    return <Route {...props} render={({ location }) => (userState.user ? children : <Redirect to={{ pathname: Screens.Login, state: { from: location } }} />)} />;
};

export default App;

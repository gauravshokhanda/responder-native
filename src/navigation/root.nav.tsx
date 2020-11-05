import { createStackNavigator, StackNavigationOptions } from '@react-navigation/stack';
import React from 'react';
import { AppHeader } from '../screens/header/generalheader.component';
import { ChatScreen } from '../screens/chat.screen';
import { HomeScreen } from '../screens/home.screen';
import { IncidentScreen } from '../screens/incident.screen';
import { TestScreen } from '../screens/test.screen';
import { Screens } from '../types/nav.types';

const Stack = createStackNavigator();

const navOptions: StackNavigationOptions = {
    headerShown: false,
};

const defaultScreenOptions = {
    header: AppHeader,
};

export const MainNav = () => {
    return (
        <Stack.Navigator screenOptions={navOptions} initialRouteName={Screens.Home}>
            <Stack.Screen name={Screens.Home} component={HomeScreen} options={{ title: 'Home', ...defaultScreenOptions }} />
            <Stack.Screen name={Screens.Chat} component={ChatScreen} options={{ title: 'Chat', ...defaultScreenOptions }} />
            <Stack.Screen name={Screens.Incident} component={IncidentScreen} options={{ title: 'Incidents', ...defaultScreenOptions }} />
            <Stack.Screen name={Screens.Test} component={TestScreen} options={{ title: 'Test', ...defaultScreenOptions }} />
        </Stack.Navigator>
    );
};

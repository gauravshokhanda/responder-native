import { createStackNavigator, StackNavigationOptions } from '@react-navigation/stack';
import React from 'react';
import { CheckInScreen } from '../screens/home/checkin.component';
import { ReportsScreen } from '../screens/home/reports.component';
import { TipsScreen } from '../screens/home/tips.component';
import { HomeScreens, Screens } from '../types/nav.types';

const Stack = createStackNavigator();

const navOptions: StackNavigationOptions = {
    headerShown: false,
};

interface IHomeNav {
    screen?: HomeScreens;
}

export const HomeNav: React.FC<IHomeNav> = ({ screen }) => {
    return (
        <Stack.Navigator screenOptions={navOptions} initialRouteName={screen}>
            <Stack.Screen name={HomeScreens.Checkin} component={CheckInScreen} options={{ title: 'Home' }} />
            <Stack.Screen name={HomeScreens.Tips} component={TipsScreen} options={{ title: 'Chat' }} />
            <Stack.Screen name={HomeScreens.Reports} component={ReportsScreen} options={{ title: 'Incidents' }} />
        </Stack.Navigator>
    );
};

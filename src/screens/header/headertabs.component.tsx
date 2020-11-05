import { Text, View } from 'native-base';
import React from 'react';
import { Image, Pressable } from 'react-native';
import { StyleSheet } from 'react-native';
import { useHistory, useLocation } from 'react-router-native';
import colors from '../../../native-base-theme/variables/colors';
import { HomeScreens, Screens } from '../../types/nav.types';

interface IHeaderTabs {}

const tabs = [
    {
        title: 'CHECK-IN',
        nav: HomeScreens.Checkin,
        image: require('../../img/ico_checkin_lg.png'),
    },
    {
        title: 'TIPS',
        nav: HomeScreens.Tips,
        image: require('../../img/ico_tips_lg.png'),
    },
    {
        title: 'REPORTS',
        nav: HomeScreens.Reports,
        image: require('../../img/ico_reports_lg.png'),
    },
];

export const HeaderTabs: React.FC<IHeaderTabs> = () => {
    const history = useHistory();
    const location = useLocation();
    const navigate = (screen: HomeScreens) => () => {
        history.push(`${Screens.Home}${screen}`);
    };

    const option = tabs.findIndex((t) => location.pathname.includes(t.nav));

    return (
        <View style={styles.container}>
            <View style={styles.tabContainer}>
                {tabs.map((t, i) => (
                    <Pressable style={styles.tab} onPress={navigate(t.nav)} key={t.nav + i}>
                        <Image style={[styles.tabImg, tabs[option]?.nav === t.nav && styles.activeTab]} source={t.image} resizeMode="contain" />
                        <Text style={styles.tabText}>{t.title}</Text>
                    </Pressable>
                ))}
            </View>
            <View style={styles.markerContainer}>
                {option > -1 ? (
                    <View
                        style={[
                            styles.marker,
                            {
                                width: `${100 / tabs.length}%`,
                                left: `${(100 / tabs.length) * option}%`,
                            },
                        ]}
                    />
                ) : null}
            </View>
        </View>
    );
};
const styles = StyleSheet.create({
    container: {
        display: 'flex',
        flexDirection: 'column',
        paddingBottom: 12,
    },
    tabContainer: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-evenly',
    },
    tab: {
        flexBasis: 0,
        minWidth: 0,
        flexGrow: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 8,
    },
    tabImg: {
        opacity: 0.4,
        height: 44,
    },
    activeTab: {
        opacity: 1,
    },
    tabText: {
        color: colors.white,
    },
    markerContainer: {
        position: 'relative',
        backgroundColor: `${colors.black}88`,
        borderRadius: 99999,
        width: '100%',
        height: 12,
    },
    marker: {
        position: 'absolute',
        backgroundColor: colors.white,
        height: 12,
        borderColor: '#00000000',
        borderWidth: 3,
        borderRadius: 9999999,
        // transition: 'all .33s ease-in-out',
    },
});

import React from 'react';
import { Image, StyleSheet, Text, Pressable, View } from 'react-native';
import colors from '../../../native-base-theme/variables/colors';

const tabs = [
    { title: 'EMERGENCY', image: require('../../img/ico_emergency_lg.png') },
    { title: 'CHAT', image: require('../../img/ico_chat_lg.png') },
];

export const Footer = () => {
    return (
        <View style={styles.container}>
            {tabs.map((t, i) => (
                <Pressable key={t.title} style={styles.tab}>
                    <View style={[styles.tabSpacing, i < tabs.length && styles.border]}>
                        <Image style={styles.tabImg} source={t.image} resizeMode="contain" />
                        <Text style={styles.tabText}>{t.title}</Text>
                    </View>
                </Pressable>
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        borderTopLeftRadius: 21,
        borderTopRightRadius: 21,
        backgroundColor: colors.white,
    },
    tab: {
        flexBasis: 0,
        minWidth: 0,
        flexGrow: 1,
        paddingTop: 18,
        paddingBottom: 18,
    },
    tabSpacing: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
    },
    tabImg: {
        height: 44,
    },
    tabText: {},
    border: {
        borderRightColor: colors.lightGrey,
        borderRightWidth: 2,
    },
});

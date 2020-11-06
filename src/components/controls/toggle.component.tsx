import { NativeBase, Text, View } from 'native-base';
import React from 'react';
import { Pressable, PressableProps, StyleSheet } from 'react-native';
import colors from '../../../native-base-theme/variables/colors';
import { inputStyle } from './common';

interface ToggleSwitch extends PressableProps {
    onText: string;
    offText: string;
    value: boolean;
    onChange: (val: boolean) => void;
}

export const ToggleSwitch: React.FC<ToggleSwitch> = ({ value, onChange, onText, offText, style, ...props }) => {
    return (
        <Pressable style={style} {...props} onPress={() => onChange(!value)}>
            <View style={styles.container}>
                <Text style={[inputStyle.label, styles.text]}>{onText}</Text>
                <View style={[styles.thumb, value ? styles.thumbOn : styles.thumbOff]} />
                <Text style={[inputStyle.label, styles.text]}>{offText}</Text>
            </View>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        position: 'relative',
        backgroundColor: colors.blue,
        borderColor: colors.white,
        borderRadius: 999,
        display: 'flex',
        flexDirection: 'row',
        padding: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    thumb: {
        position: 'absolute',
        borderRadius: 999,
        top: 0,
        bottom: 0,
        margin: 4,
        backgroundColor: colors.white,
        width: '50%',
    },
    thumbOn: {
        right: 0,
    },
    thumbOff: {
        left: 0,
    },
    text: {
        color: colors.white,
        flexBasis: 0,
        flexGrow: 1,
        width: '50%',
        textAlign: 'center',
        // backgroundColor: 'red',
        paddingBottom: 0,
    },
});

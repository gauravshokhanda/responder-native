import { StyleProp, StyleSheet, ViewStyle } from 'react-native';
import colors from '../../../native-base-theme/variables/colors';

export interface InputOptions {
    label?: string;
    style?: StyleProp<ViewStyle>;
    colorVariant?: 'light' | 'med';
}

export const inputStyle = StyleSheet.create({
    item: {
        borderColor: 'transparent',
        // marginLeft: 0,
    },
    input: {
        backgroundColor: colors.white,
        borderRadius: 12,
    },
    label: {
        color: colors.lightBlue,
        textTransform: 'uppercase',
        paddingBottom: 8,
    },
    medLabel: {
        color: colors.blue,
    },
});

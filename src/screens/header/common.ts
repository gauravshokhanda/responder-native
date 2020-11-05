import { StyleSheet } from 'react-native';
import colors from '../../../native-base-theme/variables/colors';

export const headerStyles = StyleSheet.create({
    headerWrapper: {
        backgroundColor: colors.blue,
        paddingTop: 24,
        paddingLeft: 24,
        paddingRight: 24,
    },
    header: {
        width: '100%',
        backgroundColor: colors.blue,
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 2,
        borderBottomColor: colors.white,
    },
    body: {
        flexGrow: 1,
        display: 'flex',
    },
    headerTitle: {
        fontSize: 22,
        textTransform: 'uppercase',
        alignSelf: 'center',
    },
    side: {
        flexGrow: 0,
    },
    text: {
        color: colors.white,
    },
    overline: {
        fontSize: 12,
    },
    mainLine: {
        fontSize: 16,
    },
    subHeader: {
        backgroundColor: colors.blue,
        paddingLeft: 24,
        paddingRight: 24,
    },
    icon: {
        fontSize: 24,
        color: colors.white,
    },
});

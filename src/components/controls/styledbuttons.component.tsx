import { Button, NativeBase } from 'native-base';
import React from 'react';
import { StyleSheet, Text } from 'react-native';
import colors from '../../../native-base-theme/variables/colors';

interface StyledButton extends NativeBase.Button {
    text: string;
    bordered?: boolean;
    filled?: boolean;
}
export const StyledButton: React.FC<StyledButton> = ({ text, style, bordered, filled, ...props }) => {
    return (
        <Button rounded bordered={bordered} style={[styles.button, style, bordered && styles.borderedButton, filled && styles.filledButton]} {...props}>
            <Text style={styles.buttonText}>{text}</Text>
        </Button>
    );
};

const styles = StyleSheet.create({
    button: {
        width: '80%',
        alignSelf: 'center',
    },
    buttonText: {
        color: colors.white,
        textAlign: 'center',
        width: '100%',
        fontSize: 20,
    },
    borderedButton: {
        borderColor: colors.white,
    },
    filledButton: {
        backgroundColor: colors.blue,
    },
});

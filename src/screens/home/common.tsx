import React from 'react';
import { ModalProps, StyleSheet, Text, View } from 'react-native';
import { ModalWrapper } from '../../components/containers/modal.component';

export const formStyles = StyleSheet.create({
    space: {
        paddingTop: 12,
    },
    submitSpace: {
        marginTop: 24,
    },
});

interface IErrorMsgModal extends ModalProps {
    title: string;
}

export const ErrorMsgModal: React.FC<IErrorMsgModal> = ({ title, children, ...props }) => {
    return (
        <ModalWrapper {...props}>
            <View>
                <Text>{title}</Text>
                <View>{children}</View>
            </View>
        </ModalWrapper>
    );
};

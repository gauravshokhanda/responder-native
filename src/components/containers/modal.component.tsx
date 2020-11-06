import { Icon } from 'native-base';
import React from 'react';
import { ModalProps, Pressable, StyleSheet, View } from 'react-native';
import { Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import GestureRecognizer from 'react-native-swipe-gestures';
import colors from '../../../native-base-theme/variables/colors';

const config = {
    velocityThreshold: 0.1,
    directionalOffsetThreshold: 600,
};

export const ModalWrapper: React.FC<ModalProps> = ({ children, ...props }) => {
    return (
        <Modal animationType="slide" transparent {...props}>
            <View style={styles.shadow}>
                <SafeAreaView style={styles.safe}>
                    <View style={styles.spacer}>
                        <View style={styles.container}>
                            <Pressable style={styles.exit} onPress={props.onRequestClose}>
                                <Icon type="EvilIcons" name="close" />
                            </Pressable>
                            {children}
                        </View>
                    </View>
                </SafeAreaView>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    shadow: {
        backgroundColor: '#00000088',
        width: '100%',
        height: '100%',
    },
    safe: {
        padding: 32,
    },
    spacer: {
        width: '100%',
        height: '100%',
        display: 'flex',
        justifyContent: 'center',
    },
    container: {
        backgroundColor: colors.white,
        borderRadius: 21,
        width: '100%',
        paddingTop: 32,
        paddingBottom: 32,
        paddingRight: 32,
        paddingLeft: 12,
    },
    exit: {
        position: 'absolute',
        top: 0,
        right: 0,
        padding: 16,
        zIndex: 1,
    },
});

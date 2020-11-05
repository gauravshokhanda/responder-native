import { StackScreenProps } from '@react-navigation/stack/lib/typescript/src/types';
import React from 'react';
import { Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RootStackParamList, Screens } from '../types/nav.types';
import { globalStyle } from '../styles/global.styles';

interface IChatScreen {}

export const ChatScreen: React.FC<IChatScreen> = () => {
    return (
        <SafeAreaView style={globalStyle.screen}>
            <Text>Chat</Text>
        </SafeAreaView>
    );
};

import { Item, Label, Input, View } from 'native-base';
import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { InputOptions, inputStyle } from './common';

interface ITextField extends InputOptions {
    onChangeText?: (text: string) => void;
    secureTextEntry?: boolean;
}

export const TextField: React.FC<ITextField> = ({ label, onChangeText, style, secureTextEntry }) => {
    return (
        <View style={style}>
            <Label style={inputStyle.label}>{label}</Label>
            <Item style={[inputStyle.item]} rounded bordered={false}>
                <Input style={inputStyle.input} secureTextEntry={secureTextEntry} onChangeText={onChangeText} />
            </Item>
        </View>
    );
};

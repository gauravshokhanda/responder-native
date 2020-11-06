import { View, Label, Item, Textarea, NativeBase } from 'native-base';
import React from 'react';
import { StyleSheet } from 'react-native';
import { InputOptions, inputStyle } from './common';

type IStyledTextArea = InputOptions &
    Omit<NativeBase.Textarea, 'rowSpan' | 'underline' | 'bordered'> & {
        rowSpan?: number;
        underline?: boolean;
        bordered?: boolean;
    };

export const StyledTextArea: React.FC<IStyledTextArea> = ({ label, style, colorVariant, rowSpan = 3, underline = false, bordered = false, ...props }) => {
    return (
        <View style={style}>
            <Label style={[inputStyle.label, colorVariant === 'med' && inputStyle.medLabel]}>{label}</Label>
            <Item style={[inputStyle.item]} rounded bordered={false}>
                <Textarea style={[inputStyle.input, styles.area]} rowSpan={rowSpan} underline={underline} bordered={bordered} {...props} />
            </Item>
        </View>
    );
};

const styles = StyleSheet.create({
    area: {
        width: '100%',
    },
});

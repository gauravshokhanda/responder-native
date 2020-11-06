import { Item, Label, Input, View, Text, Icon, Container, Content } from 'native-base';
import React from 'react';
import { useState } from 'react';
import { StyleProp, StyleSheet, ViewStyle } from 'react-native';
import colors from '../../../../native-base-theme/variables/colors';
import material from '../../../../native-base-theme/variables/material';
import { ModalWrapper } from '../../containers/modal.component';
import { InputOptions, inputStyle } from '../common';
import { IPickerList, PickerList } from './pickerlist.component';

export interface BasePickerOptions<T> extends InputOptions {
    placeholder?: string;
    onSelect?: (item: T) => void;
    value?: T;
}

export interface IPicker<T> extends BasePickerOptions<T> {
    keyExtractor: (item: T, index: number) => string;
}

export function Picker<T>({ label, style, placeholder, onSelect, value, colorVariant, ...props }: IPicker<T> & IPickerList<T>) {
    const [open, setOpen] = useState(false);
    const [selection, setSelection] = useState<T | undefined>(undefined);

    const val = value || selection;

    const onChange = (item: T) => {
        onSelect ? onSelect(item) : setSelection(item);
        setOpen(false);
    };
    return (
        <>
            <ModalWrapper visible={open} onRequestClose={() => setOpen(false)}>
                {open && <PickerList value={val} onSelect={onChange} {...props} />}
            </ModalWrapper>
            <View style={style}>
                <Label style={[inputStyle.label, colorVariant === 'med' && inputStyle.medLabel]}>{label}</Label>
                <Item style={[inputStyle.item, styles.item]} rounded bordered={false} onPress={() => setOpen(true)}>
                    <View style={[inputStyle.input, styles.input]}>
                        <Text style={[styles.text]}>{(val && props.optionOptions.getText(val)) || placeholder || 'Select'}</Text>
                        <Icon style={styles.arrow} type="SimpleLineIcons" name="arrow-down" />
                    </View>
                </Item>
            </View>
        </>
    );
}

export const styles = StyleSheet.create({
    item: {},
    input: {
        fontSize: material.inputFontSize,
        height: material.inputHeightBase,
        lineHeight: material.inputLineHeight,
        width: '100%',
        paddingLeft: 8,
        paddingRight: 12,
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
    },
    text: {
        flexGrow: 1,
    },
    arrow: {
        opacity: 0.5,
        flexGrow: 0,
        color: colors.blue,
    },
});

import { Body, ListItem, NativeBase, Text } from 'native-base';
import React, { useMemo } from 'react';
import { ListRenderItemInfo, StyleSheet } from 'react-native';
import { FlatListProps } from 'react-native';
import { FlatList } from 'react-native';

export interface OptionOptions<T> {
    getText: (option: T) => string;
    sortFunc?: (a: T, b: T) => number;
}
export interface IPickerList<T> extends Omit<FlatListProps<T>, 'renderItem' | 'data'> {
    options: T[];
    optionOptions: OptionOptions<T>;
    onSelect?: (item: T) => void;
    value?: T;
    RenderItem?: React.FC<IPickerItem<T>>;
}

export function PickerList<T>({ options, optionOptions, onSelect, value, RenderItem, ...props }: IPickerList<T>) {
    const { getText, sortFunc } = optionOptions;
    const sortedOptions = useMemo(() => options.sort(sortFunc || ((a: T, b: T) => getText(a).localeCompare(getText(b)))), [options, sortFunc, getText]);
    return (
        <FlatList<T>
            data={sortedOptions}
            {...props}
            renderItem={(item) =>
                RenderItem ? (
                    <RenderItem selected={value === item.item} itemInfo={item} {...optionOptions} onPress={() => onSelect?.(item.item)} />
                ) : (
                    <PickerItem selected={value === item.item} itemInfo={item} {...optionOptions} onPress={() => onSelect?.(item.item)} />
                )
            }
        />
    );
}

export type IPickerItem<T> = NativeBase.ListItem & { getText: (option: T) => string; itemInfo: ListRenderItemInfo<T> };

function PickerItem<T>({ itemInfo, getText, ...props }: IPickerItem<T>) {
    return (
        <ListItem button {...props}>
            <Body>
                <Text style={styles.itemText}>{getText(itemInfo.item)}</Text>
            </Body>
        </ListItem>
    );
}

const styles = StyleSheet.create({
    itemText: {
        textTransform: 'uppercase',
    },
});

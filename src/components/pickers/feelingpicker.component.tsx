import { ListItem, Body, Text, Left } from 'native-base';
import React, { useEffect } from 'react';
import { Image, StyleSheet } from 'react-native';
import { useAppDataState, useAppDataDispatch } from '../../contexts/appdata/appdata.context';
import { AppDataActions } from '../../contexts/appdata/appdata.types';
import { LoadStep } from '../../contexts/store.types';
import { Feeling } from '../../types/types';
import { BasePickerOptions, Picker } from '../controls/picker/picker.component';
import { IPickerItem } from '../controls/picker/pickerlist.component';

export const FeelingPicker: React.FC<BasePickerOptions<Feeling>> = (props) => {
    const appDataState = useAppDataState();
    const appDataDispatch = useAppDataDispatch();

    useEffect(() => {
        appDataDispatch({ type: AppDataActions.feelings, loadStep: LoadStep.check });
    }, [appDataDispatch]);

    const onSelect = (item: Feeling) => {
        console.log(item.Name);
    };

    return (
        <Picker<Feeling>
            label={'Feeling'}
            options={appDataState.feelings.data}
            optionOptions={{ getText: (o) => o.Name }}
            // onSelect={onSelect}
            keyExtractor={(o) => o.ID}
            {...props}
            RenderItem={PickerItem}
        />
    );
};

function PickerItem<Feeling>({ itemInfo, getText, ...props }: IPickerItem<Feeling>) {
    const item = itemInfo.item;
    console.log(item);
    return (
        <ListItem button {...props} icon style={styles.item}>
            <Left>
                <Image style={styles.image} source={{ uri: item.Emoji }} width={32} height={32} />
            </Left>
            <Body>
                <Text style={styles.itemText}>{itemInfo.item.Name || ''}</Text>
            </Body>
        </ListItem>
    );
}

const styles = StyleSheet.create({
    item: {
        paddingTop: 16,
        paddingBottom: 16,
    },
    itemText: {
        textTransform: 'uppercase',
    },
    image: {
        height: '100%',
    },
});

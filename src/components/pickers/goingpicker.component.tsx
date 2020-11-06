import React, { useEffect } from 'react';
import { useAppDataState, useAppDataDispatch } from '../../contexts/appdata/appdata.context';
import { AppDataActions } from '../../contexts/appdata/appdata.types';
import { LoadStep } from '../../contexts/store.types';
import { Going } from '../../types/types';
import { BasePickerOptions, Picker } from '../controls/picker/picker.component';

export const GoingPicker: React.FC<BasePickerOptions<Going>> = (props) => {
    const appDataState = useAppDataState();
    const appDataDispatch = useAppDataDispatch();

    useEffect(() => {
        appDataDispatch({ type: AppDataActions.goings, loadStep: LoadStep.check });
    }, [appDataDispatch]);

    const onSelect = (item: Going) => {
        console.log(item.Name);
    };

    return (
        <Picker<Going>
            label="Going"
            options={appDataState.goings.data}
            optionOptions={{ getText: (o) => o.Name }}
            // onSelect={onSelect}
            keyExtractor={(o) => o.Name}
            {...props}
        />
    );
};

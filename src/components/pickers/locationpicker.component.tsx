import React, { useEffect } from 'react';
import { useAppDataState, useAppDataDispatch } from '../../contexts/appdata/appdata.context';
import { AppDataActions } from '../../contexts/appdata/appdata.types';
import { LoadStep } from '../../contexts/store.types';
import { Feeling, Location } from '../../types/types';
import { BasePickerOptions, Picker } from '../controls/picker/picker.component';

export const LocationPicker: React.FC<BasePickerOptions<Location>> = (props) => {
    const appDataState = useAppDataState();
    const appDataDispatch = useAppDataDispatch();

    useEffect(() => {
        appDataDispatch({ type: AppDataActions.locations, loadStep: LoadStep.check });
    }, [appDataDispatch]);

    const onSelect = (item: Location) => {
        console.log(item.locationName);
    };

    return (
        <Picker<Location>
            label="Location"
            options={appDataState.locations.data}
            optionOptions={{ getText: (o) => o.locationName }}
            // onSelect={onSelect}
            keyExtractor={(o) => o.locationID}
            {...props}
        />
    );
};

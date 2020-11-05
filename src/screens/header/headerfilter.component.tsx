import { View } from 'native-base';
import React from 'react';
import { Picker } from '../../components/controls/picker/picker.component';
import { TextField } from '../../components/controls/textfield.component';
import { LocationPicker } from '../../components/pickers/locationpicker.component';
import { useAppDataDispatch, useAppDataState } from '../../contexts/appdata/appdata.context';

export const HeaderFilter: React.FC = () => {
    return (
        <View>
            <LocationPicker />
        </View>
    );
};

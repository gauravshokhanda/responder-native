import { View, Text } from 'native-base';
import React from 'react';
import { FeelingPicker } from '../../components/pickers/feelingpicker.component';

export const CheckInScreen = () => {
    return (
        <View>
            <FeelingPicker label="What's going on?" colorVariant="med" />
        </View>
    );
};

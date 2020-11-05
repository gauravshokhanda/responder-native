import { Text, View } from 'native-base';
import React from 'react';
import { date, TEXT } from '../../helpers/pipes';
import { headerStyles } from './common';

interface IStatusHeader {}

export const StatusHeader: React.FC<IStatusHeader> = () => {
    return (
        <View style={headerStyles.body}>
            <Text style={[headerStyles.text, headerStyles.overline]}>School ID</Text>
            <Text style={[headerStyles.text, headerStyles.mainLine]}>{date(TEXT)(new Date())}</Text>
        </View>
    );
};

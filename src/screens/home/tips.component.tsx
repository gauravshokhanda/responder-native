import { Text, View } from 'native-base';
import React, { useState } from 'react';
import { StyleSheet } from 'react-native';
import { inputStyle } from '../../components/controls/common';
import { StyledButton } from '../../components/controls/styledbuttons.component';
import { StyledTextArea } from '../../components/controls/textarea.component';
import { ToggleSwitch } from '../../components/controls/toggle.component';
import { FeelingPicker } from '../../components/pickers/feelingpicker.component';
import { LocationPicker } from '../../components/pickers/locationpicker.component';
import { LevelSlider } from '../../components/sliders/levelslider.component';
import { formStyles } from './common';

export const TipsScreen = () => {
    const [secret, setSecret] = useState(false);

    return (
        <View>
            <FeelingPicker label="What's going on?" colorVariant="med" />
            <View style={styles.secretContainer}>
                <Text style={[inputStyle.label, inputStyle.medLabel, styles.secretText]}>Is this a secret between us?</Text>
                <ToggleSwitch value={secret} onChange={setSecret} onText="Yes" offText="No" style={styles.secretToggle} />
            </View>
            <LevelSlider label="Level" colorVariant="med" />
            <LocationPicker label="Who?" colorVariant="med" style={formStyles.space} />
            <StyledTextArea label="What's Happening?" colorVariant="med" style={formStyles.space} />
            <StyledButton text="Check-In" filled style={formStyles.submitSpace} />
        </View>
    );
};

const styles = StyleSheet.create({
    secretContainer: {
        width: '100%',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 72,
    },
    secretText: {
        paddingBottom: 0,
    },
    secretToggle: {
        width: 96,
    },
});

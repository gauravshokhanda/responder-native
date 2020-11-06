import React from 'react';
import { useState } from 'react';
import colors from '../../../native-base-theme/variables/colors';
import { IStyledSlider, StyledSlider } from '../controls/slider/styledslider.component';

export const LevelSlider: React.FC<IStyledSlider> = (props) => {
    const [val, setVal] = useState(1);
    return (
        <StyledSlider
            label="Level"
            colorVariant="med"
            value={val}
            onValueChange={setVal}
            minimumValue={1}
            maximumValue={10}
            thumbTintColor={colors.blue}
            minimumTrackTintColor={colors.blue}
            step={1}
            {...props}
        />
    );
};

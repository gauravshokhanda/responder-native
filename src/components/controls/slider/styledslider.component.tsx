import Slider, { SliderProps } from '@react-native-community/slider';
import { Label, Item, Text } from 'native-base';
import React, { useRef } from 'react';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { color } from 'react-native-reanimated';
import colors from '../../../../native-base-theme/variables/colors';
import { InputOptions, inputStyle } from '../common';

export type IStyledSlider = Omit<SliderProps, 'ref'> & InputOptions & {};

export const StyledSlider: React.FC<IStyledSlider> = ({ style, colorVariant, label, ...props }) => {
    const contW = useRef<number>(0);
    const markW = useRef<number>(0);

    const maxSteps = (props.maximumValue || 1) - (props.minimumValue || 1);
    const stepSize = (contW.current - 32) / maxSteps;
    const left = 16 - markW.current / 2 + ((props.value || 1) - (props.minimumValue || 1)) * stepSize;

    const [showMarker, setShowMarker] = useState(false);

    return (
        <View style={[style, styles.container]}>
            <Label style={[inputStyle.label, colorVariant === 'med' && inputStyle.medLabel]}>{label}</Label>
            <Item style={[inputStyle.item, styles.item]} rounded bordered={false}>
                <View style={[inputStyle.input, styles.input]}>
                    <View onLayout={(evt) => (contW.current = evt.nativeEvent.layout.width)}>
                        {showMarker && (
                            <View onLayout={(evt) => (markW.current = evt.nativeEvent.layout.width)} style={[styles.markerContainer, { left }]} pointerEvents="none">
                                <View style={styles.markerDisplay}>
                                    <Text>{props.value}</Text>
                                </View>
                                <View style={styles.markerPin} />
                            </View>
                        )}
                        <Slider style={styles.slider} {...props} onSlidingStart={() => setShowMarker(true)} onSlidingComplete={() => setShowMarker(false)} />
                    </View>
                </View>
            </Item>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
    },
    item: {
        width: '100%',
    },
    slider: {
        width: '100%',
    },
    input: {
        width: '100%',
        height: 48,
        display: 'flex',
        justifyContent: 'center',
        overflow: 'visible',
    },
    markerContainer: {
        position: 'absolute',
        bottom: '100%',
        display: 'flex',
        alignItems: 'center',
        overflow: 'visible',
        zIndex: 1,
    },
    markerDisplay: {
        // width: 'fit-content',
        width: 24,
        height: 24,
        borderRadius: 999,
        borderWidth: 2,
        borderColor: colors.blue,
        backgroundColor: colors.white,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    },
    markerPin: {
        width: 1,
        height: 8,
        backgroundColor: colors.blue,
    },
});

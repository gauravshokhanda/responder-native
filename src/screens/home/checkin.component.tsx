import { Text, View } from 'native-base';
import React, { useState } from 'react';
import { checkin } from '../../api/api';
import { ModalWrapper } from '../../components/containers/modal.component';
import { StyledButton } from '../../components/controls/styledbuttons.component';
import { StyledTextArea } from '../../components/controls/textarea.component';
import { FeelingPicker } from '../../components/pickers/feelingpicker.component';
import { GoingPicker } from '../../components/pickers/goingpicker.component';
import { LevelSlider } from '../../components/sliders/levelslider.component';
import { useAppDispatch, useAppState } from '../../contexts/app/app.context';
import { AppActions, CheckInForm } from '../../contexts/app/app.type';
import { ResStatus } from '../../types/api.types';
import { ErrorMsgModal, formStyles } from './common';

export const CheckInScreen = () => {
    const appState = useAppState();
    const appDispatch = useAppDispatch();
    const [error, setError] = useState<{ title?: string; errors?: string[] }>({});

    const makeChange = (change: Partial<CheckInForm>) => {
        appDispatch({ type: AppActions.checkIn, payload: change });
    };

    const runCheckin = async () => {
        const err = [];
        if (!appState.checkin.feeling?.ID) {
            err.push('How are you feeling?');
        }
        if (!appState.checkin.going?.ID) {
            err.push('Where are you going?');
        }
        if (!appState.checkin.level) {
            err.push('How important is this to you?');
        }
        if (!appState.checkin.desc) {
            err.push("How would you more specifically describe what's going on?");
        }
        if (err.length) {
            setError({ title: 'Missing Value', errors: err });
        } else if (appState.checkin.feeling?.ID && appState.checkin.going?.ID && appState.checkin.level && appState.checkin.desc) {
            const res = await checkin({
                feelingID: appState.checkin.feeling.ID,
                goingID: appState.checkin.going.ID,
                checkInLevel: appState.checkin.level?.toString(),
                checkInDescription: appState.checkin.desc,
            });
            if (res.status === ResStatus.success) {
                appDispatch({ type: AppActions.checkIn, payload: { feeling: undefined, going: undefined, level: undefined, desc: '' } });
            } else {
                setError({
                    title: 'Something went wrong...',
                    errors: ["There was a problem checking in. Please check your data connection and try again later. We don't want to miss you"],
                });
            }
            console.log(res);
        }
    };

    return (
        <>
            <ErrorMsgModal title={error.title || ''} visible={!!error.errors?.length} onRequestClose={() => setError({})}>
                {error.errors?.map((e, i) => (
                    <Text key={i}>{e}</Text>
                ))}
            </ErrorMsgModal>

            <View>
                <FeelingPicker label="What's going on?" colorVariant="med" onSelect={(feeling) => makeChange({ feeling })} value={appState.checkin.feeling} />
                <LevelSlider label="Level" colorVariant="med" style={formStyles.space} onValueChange={(level) => makeChange({ level })} value={appState.checkin.level} />
                <GoingPicker label="I am going to ..." colorVariant="med" style={formStyles.space} onSelect={(going) => makeChange({ going })} value={appState.checkin.going} />
                <StyledTextArea label="What's Happening?" colorVariant="med" style={formStyles.space} onChangeText={(desc) => makeChange({ desc })} value={appState.checkin.desc} />
                <StyledButton text="Check-In" filled style={formStyles.submitSpace} onPress={runCheckin} />
            </View>
        </>
    );
};

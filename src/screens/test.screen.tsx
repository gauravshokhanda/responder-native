import { StackScreenProps } from '@react-navigation/stack/lib/typescript/src/types';
import { format } from 'date-fns';
import React, { useEffect, useState, useRef } from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
// import { AndroidBeacons } from '../beacons/android';
import { BeaconHandler } from '../beacons/beaconhandler';
import { BeaconData } from '../beacons/beacons.type';
// import { beaconSetup } from '../beacons/kontaktio';
import { RootStackParamList, Screens } from '../types/nav.types';
import { globalStyle } from '../styles/global.styles';

interface ITestScreen extends StackScreenProps<RootStackParamList, Screens.Test> {}

export const TestScreen: React.FC<ITestScreen> = () => {
    const [beaconData, setBeaconData] = useState<BeaconData | undefined>();
    const beaconHandler = useRef<BeaconHandler>();
    const [ping, setPing] = useState<Date>(new Date());

    // useEffect(() => {
    //   (async () => {
    //     if (Platform.OS === 'android') {
    //       console.log('init');
    //       const handler = new AndroidBeacons('Region 1');
    //       androidBeaconHandler.current = handler;
    //       await handler.init();
    //       handler.addEventListener((data) => {
    //         setBeaconData(data);
    //         setPing(new Date());
    //       });
    //     }
    //   })();
    //   return () => {
    //     (async () => {
    //       androidBeaconHandler.current?.stop();
    //     })();
    //   };
    // }, []);

    useEffect(() => {
        (async () => {
            const handler = new BeaconHandler();
            beaconHandler.current = handler;
            await handler.init();
            handler.addEventListener((data: BeaconData) => {
                setBeaconData(data);
                setPing(new Date());
            });
            handler.start();
        })();
        return () => {
            if (beaconHandler.current) {
                beaconHandler.current.stop();
            }
        };
    }, []);

    console.log('beacons: ', beaconData);
    return (
        <SafeAreaView style={globalStyle.screen}>
            <Text>{beaconData?.identifier}</Text>
            <Text>{`Last Ping: ${format(ping, 'HH:mm:ss.SSS')}`}</Text>
            {beaconData?.beacons
                .sort((a, b) => distanceOrder[a.proximity] - distanceOrder[b.proximity])
                .map((b) => (
                    <View style={styles.entry}>
                        <Text>{`Address: ${b.address}`}</Text>
                        <Text>{`Proximity: ${b.proximity}`}</Text>
                        <Text>{`Accuracy: ${b.accuracy}`}</Text>
                    </View>
                ))}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    entry: {
        padding: 12,
    },
});

const distanceOrder = {
    immediate: 0,
    near: 1,
    far: 2,
    unknown: 3,
};

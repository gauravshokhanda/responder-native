import { Icon, Title, Button, View } from 'native-base';
import React from 'react';
import { RouteComponentProps } from 'react-router-native';
import { Screens } from '../../types/nav.types';
import { headerStyles } from './common';

interface IGeneralHeader extends RouteComponentProps {}

export const GeneralHeader: React.FC<IGeneralHeader> = ({ location, match, history }) => {
    const goHome = () => {
        history.push(Screens.Home);
    };
    return (
        <>
            <View style={headerStyles.side}>
                <Button transparent onPress={goHome}>
                    <Icon type="MaterialIcons" name="arrow-back" style={headerStyles.icon} />
                </Button>
            </View>
            <View style={headerStyles.body}>
                <Title style={headerStyles.headerTitle}>{location.pathname.replace(match.url, '').replace('/', '')}</Title>
            </View>
        </>
    );
};

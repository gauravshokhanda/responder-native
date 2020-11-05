import { Icon, Button, View } from 'native-base';
import React from 'react';
import { headerStyles } from './common';

interface IAppHeader {
    openMenu: () => void;
}

export const AppHeader: React.FC<IAppHeader> = ({ children, openMenu }) => {
    return (
        <View style={headerStyles.headerWrapper}>
            <View style={headerStyles.header}>
                {children}
                <View style={headerStyles.side}>
                    <Button transparent onPress={openMenu}>
                        <Icon type="SimpleLineIcons" name="settings" style={headerStyles.icon} />
                    </Button>
                </View>
            </View>
        </View>
    );
};

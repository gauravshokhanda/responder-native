import { Button, Container, Content, Drawer, View } from 'native-base';
import React, { ReactNode, useEffect, useState } from 'react';
import { useRef } from 'react';
import { StyleSheet, Text } from 'react-native';
import { Route, RouteComponentProps, Switch } from 'react-router-native';
import colors from '../../native-base-theme/variables/colors';
import { HomeScreens } from '../types/nav.types';
import { MainMenu } from './drawer/mainmenu.component';
import { Footer } from './footer/footer.component';
import { AppHeader } from './header/appheader.component';
import { headerStyles } from './header/common';
import { GeneralHeader } from './header/generalheader.component';
import { HeaderFilter } from './header/headerfilter.component';
import { HeaderTabs } from './header/headertabs.component';
import { StatusHeader } from './header/statusheader.component';
import { CheckInScreen } from './home/checkin.component';
import { ReportsScreen } from './home/reports.component';
import { TipsScreen } from './home/tips.component';

interface IHomeScreen extends RouteComponentProps {
    openMenu: () => void;
}

export const HomeScreen: React.FC<IHomeScreen> = (props) => {
    const drawerRef = useRef<Drawer>(null);
    const openMenu = () => (drawerRef.current as any)?._root.open();
    return <HomeDrawer drawerRef={drawerRef} screen={<HomeComponent {...props} openMenu={openMenu} />} menu={<MainMenu />} />;
};

const HomeComponent: React.FC<IHomeScreen> = ({ location, match, openMenu }) => {
    return (
        <Container>
            <AppHeader openMenu={openMenu}>
                <Switch>
                    <Route path={match.url} exact component={StatusHeader} />
                    <Route path={match.url} component={GeneralHeader} />
                </Switch>
            </AppHeader>
            <View style={headerStyles.subHeader}>
                <Switch>
                    <Route path={match.url} exact component={() => <Text style={styles.subText}>Good Morning</Text>} />
                    <Route path={match.url} component={HeaderFilter} />
                </Switch>
                <HeaderTabs />
            </View>
            <Container style={styles.body}>
                <Content>
                    <Switch>
                        <Route path={`${match.url}${HomeScreens.Checkin}`} component={CheckInScreen} />
                        <Route path={`${match.url}${HomeScreens.Tips}`} component={TipsScreen} />
                        <Route path={`${match.url}${HomeScreens.Reports}`} component={ReportsScreen} />
                    </Switch>
                </Content>
            </Container>
            <View>
                <Footer />
            </View>
        </Container>
    );
};

interface HomeDrawer {
    menu: ReactNode;
    screen: ReactNode;
    drawerRef: React.MutableRefObject<Drawer | null>;
}

const HomeDrawer: React.FC<HomeDrawer> = ({ menu, screen, drawerRef }) => {
    return (
        <Drawer ref={drawerRef} side="right" panOpenMask={0.25} panCloseMask={0.25} captureGestures={true} negotiatePan={true} content={menu}>
            {screen}
        </Drawer>
    );
};

const styles = StyleSheet.create({
    content: {},
    container: {
        display: 'flex',
        flexDirection: 'column',
    },
    subText: {
        fontSize: 22,
        color: colors.lightBlue,
        paddingTop: 16,
        paddingBottom: 16,
    },
    body: {
        backgroundColor: colors.lightGrey,
        paddingLeft: 24,
        paddingRight: 24,
        flexGrow: 1,
        marginBottom: -24,
        paddingBottom: 24,
    },
    footer: {},
});

import { Body, Button, Container, Content, Drawer, View } from 'native-base';
import React, { ReactNode, useEffect, useState } from 'react';
import { useRef } from 'react';
import { Animated, Keyboard } from 'react-native';
import { StyleSheet, Text } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import LinearGradient from 'react-native-linear-gradient';
import { Route, RouteComponentProps, Switch } from 'react-router-native';
import colors from '../../native-base-theme/variables/colors';
import { useAppDispatch, useAppStateRef } from '../contexts/app/app.context';
import { AppActions } from '../contexts/app/app.type';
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
    const lastLoc = useRef('');
    const collapseRef = useRef<{ max: number; anim: Animated.Value }>({ max: 0, anim: new Animated.Value(8) });
    const appStateRef = useAppStateRef();
    const appDispatch = useAppDispatch();
    const [collapse, setCollapse] = useState(false);

    if (location.pathname !== lastLoc.current) {
        collapseRef.current.max = 0;
        lastLoc.current = location.pathname;
    }

    useEffect(() => {
        collapseRef.current.max = 0;
    }, [location.pathname]);

    useEffect(() => {
        appDispatch({ type: AppActions.headerCollapsable, payload: true });
        const showListener = Keyboard.addListener('keyboardDidShow', () => {
            if (appStateRef.current.headerCollapsable) {
                setCollapse(true);
            }
        });
        const hideListener = Keyboard.addListener('keyboardDidHide', () => setCollapse(false));
        return () => {
            showListener.remove();
            hideListener.remove();
        };
    }, [appStateRef, appDispatch]);

    useEffect(() => {
        const col = collapseRef.current.anim;
        if (!collapseRef.current.max) {
            return;
        }
        if (collapse) {
            Animated.timing(col, { toValue: 8, duration: 250, useNativeDriver: false }).start();
        } else {
            Animated.timing(col, { toValue: collapseRef.current.max, duration: 250, useNativeDriver: false }).start();
        }
    }, [collapseRef, collapse]);

    return (
        <Container>
            <AppHeader openMenu={openMenu}>
                <Switch>
                    <Route path={match.url} exact component={StatusHeader} />
                    <Route path={match.url} component={GeneralHeader} />
                </Switch>
            </AppHeader>
            <Animated.View
                style={[headerStyles.subHeader, !!collapseRef.current.max && { height: collapseRef.current.anim }]}
                onLayout={(evt) => {
                    if (!collapseRef.current.max) {
                        collapseRef.current.max = evt.nativeEvent.layout.height;
                        collapseRef.current.anim.setValue(evt.nativeEvent.layout.height);
                    }
                }}>
                <View style={[styles.filterContainer]}>
                    <Switch>
                        <Route path={match.url} exact component={Greeting} />
                        <Route path={match.url} component={HeaderFilter} />
                    </Switch>
                </View>
                <View style={[styles.tabsContainer]}>
                    <HeaderTabs />
                </View>
            </Animated.View>
            <Container style={styles.body}>
                <LinearGradient
                    pointerEvents="none"
                    colors={[colors.lightGrey, `${colors.lightGrey}00`]}
                    style={styles.linearGradientTop}
                    start={{ x: 0, y: 0.1 }}
                    end={{ x: 0, y: 1 }}
                />
                <ScrollView scrollIndicatorInsets={{ top: 16, bottom: 16, left: 0, right: 0 }}>
                    <View style={styles.content}>
                        <Switch>
                            <Route path={`${match.url}${HomeScreens.Checkin}`} component={CheckInScreen} />
                            <Route path={`${match.url}${HomeScreens.Tips}`} component={TipsScreen} />
                            <Route path={`${match.url}${HomeScreens.Reports}`} component={ReportsScreen} />
                        </Switch>
                    </View>
                </ScrollView>
                <LinearGradient
                    pointerEvents="none"
                    colors={[`${colors.lightGrey}00`, colors.lightGrey]}
                    style={styles.LinearGradientBottom}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 0, y: 0.9 }}
                />
            </Container>
            <View>
                <Footer />
            </View>
        </Container>
    );
};

const Greeting = () => {
    const now = new Date().getHours();
    const txt = now > 4 && now < 12 ? 'Good Morning' : now < 5 ? 'Good Afternoon' : 'Good Evening';
    return <Text style={styles.subText}>{txt}</Text>;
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
    dummy: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
    },
    container: {
        display: 'flex',
        flexDirection: 'column',
    },
    filterContainer: {
        paddingTop: 16,
    },
    tabsContainer: {
        paddingTop: 16,
    },
    subText: {
        fontSize: 22,
        color: colors.lightBlue,
    },
    body: {
        backgroundColor: colors.lightGrey,
        //
        paddingLeft: 16,
        paddingRight: 16,
        flexGrow: 1,
        marginBottom: -24,
        paddingBottom: 24,
        overflow: 'visible',
    },
    content: {
        paddingTop: 16,
        paddingLeft: 8,
        paddingRight: 8,
        paddingBottom: 24,
    },
    footer: {},
    linearGradientTop: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 16,
        zIndex: 1,
    },
    LinearGradientBottom: {
        position: 'absolute',
        bottom: 24,
        left: 0,
        right: 0,
        height: 24,
        zIndex: 1,
    },
    hideHeader: {
        maxHeight: 0,
        overflow: 'hidden',
        paddingTop: 4,
    },
});

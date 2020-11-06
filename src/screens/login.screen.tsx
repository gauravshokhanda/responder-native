import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { Button, Container, Form, View } from 'native-base';
import colors from '../../native-base-theme/variables/colors';
import { TextField } from '../components/controls/textfield.component';
import { LoginReq } from '../types/api.types';
import { useReducer } from 'react';
import { useUserDispatch, useUserState } from '../contexts/user/user.context';
import { UserActions } from '../contexts/user/usercontext.type';
import { StyledButton } from '../components/controls/styledbuttons.component';

interface ILoginScreen {}

const reducer = (state: Partial<LoginReq>, update: Partial<LoginReq>) => ({ ...state, ...update });

export const LoginScreen: React.FC<ILoginScreen> = () => {
    const [cred, dispatch] = useReducer(reducer, {});
    const userState = useUserState();
    const userDispatch = useUserDispatch();

    const onLogin = () => {
        userDispatch({ type: UserActions.login, payload: cred });
    };

    return (
        <Container>
            <View style={styles.root}>
                <Form style={styles.form}>
                    <TextField label="Username" style={[styles.input]} onChangeText={(val) => dispatch({ login: val })} />
                    <TextField label="Password" style={[styles.input, styles.space]} secureTextEntry onChangeText={(val) => dispatch({ password: val })} />
                    <Text style={[styles.errorText, styles.space]}>{userState.loginError ? 'There was a problem logging in.' : ''}</Text>
                    <StyledButton bordered style={styles.doubleSpace} onPress={onLogin} text="Login" />
                </Form>
            </View>
        </Container>
    );
};

const styles = StyleSheet.create({
    root: {
        backgroundColor: colors.blue,
        paddingLeft: 24,
        paddingRight: 24,
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
    },
    input: {
        width: '100%',
    },
    space: {
        marginTop: 24,
    },
    doubleSpace: {
        marginTop: 48,
    },
    errorText: {
        color: colors.red,
        alignSelf: 'center',
    },
});

import { Body, Container, Icon, Left, List, ListItem, Text, Content } from 'native-base';
import React from 'react';
import { StyleSheet } from 'react-native';
import { useUserDispatch } from '../../contexts/user/user.context';
import { UserActions } from '../../contexts/user/usercontext.type';

export const MainMenu = () => {
    const userDispatch = useUserDispatch();
    return (
        <Container>
            <Content>
                <List>
                    <ListItem icon onPress={() => userDispatch({ type: UserActions.logout })}>
                        <Left>
                            <Icon type="SimpleLineIcons" name="logout" />
                        </Left>
                        <Body>
                            <Text>Logout</Text>
                        </Body>
                    </ListItem>
                </List>
            </Content>
        </Container>
    );
};

const styles = StyleSheet.create({});

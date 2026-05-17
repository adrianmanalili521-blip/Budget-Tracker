import AntDesign from '@expo/vector-icons/AntDesign';
import Feather from '@expo/vector-icons/Feather';

import { Tabs } from 'expo-router';

import {
    ActivityIndicator,
    StyleSheet,
    View,
} from 'react-native';

import LoginScreen from '../components/LoginScreen';

import {
    AuthProvider,
    useAuth,
} from '../context/AuthContext';

import {
    TransactionProvider,
} from '../context/TransactionContext';

function TabLayout() {

    return (
        <View style={styles.container}>

            <Tabs
                screenOptions={{
                    headerShown: false,
                    tabBarActiveTintColor:
                        '#000',
                }}
            >

                <Tabs.Screen
                    name="index"
                    options={{
                        title: 'Transactions',
                        tabBarIcon: ({
                            size,
                            color,
                        }) => (
                            <Feather
                                name="list"
                                size={size}
                                color={color}
                            />
                        ),
                    }}
                />

                <Tabs.Screen
                    name="summaryView"
                    options={{
                        title: 'Summary',
                        tabBarIcon: ({
                            size,
                            color,
                        }) => (
                            <AntDesign
                                name="bar-chart"
                                size={size}
                                color={color}
                            />
                        ),
                    }}
                />

                <Tabs.Screen
                    name="+not-found"
                    options={{
                        href: null,
                    }}
                />

            </Tabs>

        </View>
    );
}

function RootLayout() {

    const { user, loading } =
        useAuth();

    if (loading) {
        return (
            <View
                style={[
                    styles.container,
                    styles.centerContent,
                ]}
            >
                <ActivityIndicator
                    size="large"
                    color="#4A90E2"
                />
            </View>
        );
    }

    return user ? (
        <TabLayout />
    ) : (
        <LoginScreen />
    );
}

export default function Layout() {

    return (
        <AuthProvider>

            <TransactionProvider>

                <RootLayout />

            </TransactionProvider>

        </AuthProvider>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },

    centerContent: {
        justifyContent: 'center',
        alignItems: 'center',
    },
});
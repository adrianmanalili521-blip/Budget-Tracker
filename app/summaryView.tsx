import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

import { useState } from 'react';

import Feather from '@expo/vector-icons/Feather';

import Card from '../components/card';
import CustomHeader from '../components/customeHeader';
import CustomToggleButton from '../components/customToggleButton';
import DashboardView from '../components/dashboardView';

import { useTransactions } from '../context/TransactionContext';

function SummaryView() {

    // GET GLOBAL TRANSACTIONS
    const { transactions } =
        useTransactions();

    const [selected, setSelected] =
        useState('week');

    return (
        <ScrollView style={styles.scrollView}>

            <View style={styles.mainContainer}>

                {/* HEADER */}
                <CustomHeader />

                {/* DASHBOARD */}
                <DashboardView
                    transactions={transactions}
                />

                <View style={styles.container}>

                    {/* TOGGLE BUTTON */}
                    <CustomToggleButton
                        selected={selected}
                        setSelected={setSelected}
                    />

                    {/* SUMMARY CARD */}
                    <Card
                        title={
                            selected === 'week'
                                ? 'summaryWeek'
                                : 'summaryMonth'
                        }
                        transactions={transactions}
                    />

                    {/* CATEGORY HEADER */}
                    <View style={styles.categoryHeader}>

                        <Feather
                            name="trending-down"
                            size={24}
                            color="black"
                        />

                        <Text style={styles.categoryTitle}>
                            Spending by Category
                        </Text>

                    </View>

                    {/* FOOD */}
                    <TouchableOpacity activeOpacity={0.8}>
                        <Card
                            title="food"
                            transactions={transactions}
                        />
                    </TouchableOpacity>

                    {/* TRANSPORT */}
                    <TouchableOpacity activeOpacity={0.8}>
                        <Card
                            title="transport"
                            transactions={transactions}
                        />
                    </TouchableOpacity>

                    {/* ENTERTAINMENT */}
                    <TouchableOpacity activeOpacity={0.8}>
                        <Card
                            title="entertainment"
                            transactions={transactions}
                        />
                    </TouchableOpacity>

                    {/* BILLS */}
                    <TouchableOpacity activeOpacity={0.8}>
                        <Card
                            title="bills"
                            transactions={transactions}
                        />
                    </TouchableOpacity>

                </View>

            </View>

        </ScrollView>
    );
}

const styles = StyleSheet.create({

    scrollView: {
        flex: 1,
        backgroundColor: '#F8F9FA',
    },

    mainContainer: {
        flex: 1,
    },

    container: {
        width: '100%',

        flexDirection: 'column',

        justifyContent: 'center',

        alignItems: 'center',

        gap: 15,

        paddingBottom: 30,

        backgroundColor: '#F8F9FA',
    },

    categoryHeader: {
        width: '100%',

        paddingHorizontal: 20,

        marginTop: 10,

        flexDirection: 'row',

        justifyContent: 'flex-start',

        alignItems: 'center',

        gap: 10,
    },

    categoryTitle: {
        fontSize: 28,
        fontWeight: 'bold',
    },
});

export default SummaryView;
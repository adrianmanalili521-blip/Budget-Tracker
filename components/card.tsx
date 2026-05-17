import { StyleSheet, Text, View } from 'react-native';

import AntDesign from '@expo/vector-icons/AntDesign';
import Feather from '@expo/vector-icons/Feather';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import Ionicons from '@expo/vector-icons/Ionicons';

import { Transaction } from '../interface/transactionInterface';

interface CardProps {
    title: string;
    transactions?: Transaction[];
}

function Card({
    title,
    transactions = [],
}: CardProps) {

    // TOTAL INCOME
    const totalIncome = transactions
        .filter(
            (item) => item.type === 'income'
        )
        .reduce(
            (sum, item) => sum + item.amount,
            0
        );

    // TOTAL EXPENSES
    const totalExpenses = transactions
        .filter(
            (item) => item.type === 'expense'
        )
        .reduce(
            (sum, item) => sum + item.amount,
            0
        );

    // SAVINGS
    const totalSaved =
        totalIncome - totalExpenses;

    // CATEGORY TOTALS
    const foodTotal = transactions
        .filter(
            (item) =>
                item.type === 'expense' &&
                item.category?.toLowerCase() === 'food'
        )
        .reduce(
            (sum, item) => sum + item.amount,
            0
        );

    const transportTotal = transactions
        .filter(
            (item) =>
                item.type === 'expense' &&
                item.category?.toLowerCase() === 'transport'
        )
        .reduce(
            (sum, item) => sum + item.amount,
            0
        );

    const entertainmentTotal = transactions
        .filter(
            (item) =>
                item.type === 'expense' &&
                item.category?.toLowerCase() === 'entertainment'
        )
        .reduce(
            (sum, item) => sum + item.amount,
            0
        );

    const billsTotal = transactions
        .filter(
            (item) =>
                item.type === 'expense' &&
                item.category?.toLowerCase() === 'bills'
        )
        .reduce(
            (sum, item) => sum + item.amount,
            0
        );

    // PERCENTAGES
    const foodPercent =
        totalExpenses > 0
            ? (foodTotal / totalExpenses) * 100
            : 0;

    const transportPercent =
        totalExpenses > 0
            ? (transportTotal / totalExpenses) * 100
            : 0;

    const entertainmentPercent =
        totalExpenses > 0
            ? (entertainmentTotal / totalExpenses) * 100
            : 0;

    const billsPercent =
        totalExpenses > 0
            ? (billsTotal / totalExpenses) * 100
            : 0;

    // INCOME CARD
    if (title === 'Income') {
        return (
            <View style={styles.container}>
                <View style={styles.row}>
                    <Feather
                        name="trending-up"
                        size={24}
                        color="green"
                    />
                    <Text>Income</Text>
                </View>

                <Text style={styles.amount}>
                    ₱{totalIncome.toFixed(2)}
                </Text>
            </View>
        );
    }

    // EXPENSE CARD
    if (title === 'Expenses') {
        return (
            <View style={styles.container}>
                <View style={styles.row}>
                    <Feather
                        name="trending-down"
                        size={24}
                        color="red"
                    />
                    <Text>Expenses</Text>
                </View>

                <Text style={styles.amount}>
                    ₱{totalExpenses.toFixed(2)}
                </Text>
            </View>
        );
    }

    // WEEK SUMMARY
    if (title === 'summaryWeek') {
        return (
            <View style={styles.summary}>
                <Text>Last 7 days</Text>

                <View style={styles.row}>
                    <Text style={styles.summaryAmount}>
                        ₱{totalExpenses.toFixed(2)}
                    </Text>

                    <Text> total spent</Text>
                </View>

                <View style={styles.summaryRow}>
                    <Text>
                        Income ₱{totalIncome.toFixed(2)}
                    </Text>

                    <Text>
                        Saved ₱{totalSaved.toFixed(2)}
                    </Text>
                </View>
            </View>
        );
    }

    // MONTH SUMMARY
    if (title === 'summaryMonth') {
        return (
            <View style={styles.summary}>
                <Text>Last 30 days</Text>

                <View style={styles.row}>
                    <Text style={styles.summaryAmount}>
                        ₱{totalExpenses.toFixed(2)}
                    </Text>

                    <Text> total spent</Text>
                </View>

                <View style={styles.summaryRow}>
                    <Text>
                        Income ₱{totalIncome.toFixed(2)}
                    </Text>

                    <Text>
                        Saved ₱{totalSaved.toFixed(2)}
                    </Text>
                </View>
            </View>
        );
    }

    // FOOD
    if (title === 'food') {
        return (
            <View style={styles.spendingCard}>
                <AntDesign
                    name="shopping-cart"
                    size={24}
                    color="black"
                    style={styles.icon}
                />

                <View style={{ marginLeft: 35 }}>
                    <Text style={styles.title}>
                        Food
                    </Text>

                    <Text>
                        {foodPercent.toFixed(1)}% of total
                    </Text>
                </View>

                <Text style={styles.cardAmount}>
                    ₱{foodTotal.toFixed(2)}
                </Text>

                <View
                    style={[
                        styles.progressBar,
                        {
                            width: `${foodPercent}%`,
                        },
                    ]}
                />
            </View>
        );
    }

    // TRANSPORT
    if (title === 'transport') {
        return (
            <View style={styles.spendingCard}>
                <AntDesign
                    name="car"
                    size={24}
                    color="black"
                    style={styles.icon}
                />

                <View style={{ marginLeft: 35 }}>
                    <Text style={styles.title}>
                        Transport
                    </Text>

                    <Text>
                        {transportPercent.toFixed(1)}% of total
                    </Text>
                </View>

                <Text style={styles.cardAmount}>
                    ₱{transportTotal.toFixed(2)}
                </Text>

                <View
                    style={[
                        styles.progressBar,
                        {
                            width: `${transportPercent}%`,
                        },
                    ]}
                />
            </View>
        );
    }

    // ENTERTAINMENT
    if (title === 'entertainment') {
        return (
            <View style={styles.spendingCard}>
                <Ionicons
                    name="game-controller"
                    size={24}
                    color="black"
                    style={styles.icon}
                />

                <View style={{ marginLeft: 35 }}>
                    <Text style={styles.title}>
                        Entertainment
                    </Text>

                    <Text>
                        {entertainmentPercent.toFixed(1)}% of total
                    </Text>
                </View>

                <Text style={styles.cardAmount}>
                    ₱{entertainmentTotal.toFixed(2)}
                </Text>

                <View
                    style={[
                        styles.progressBar,
                        {
                            width: `${entertainmentPercent}%`,
                        },
                    ]}
                />
            </View>
        );
    }

    // BILLS
    if (title === 'bills') {
        return (
            <View style={styles.spendingCard}>
                <FontAwesome5
                    name="money-bill"
                    size={24}
                    color="black"
                    style={styles.icon}
                />

                <View style={{ marginLeft: 35 }}>
                    <Text style={styles.title}>
                        Bills
                    </Text>

                    <Text>
                        {billsPercent.toFixed(1)}% of total
                    </Text>
                </View>

                <Text style={styles.cardAmount}>
                    ₱{billsTotal.toFixed(2)}
                </Text>

                <View
                    style={[
                        styles.progressBar,
                        {
                            width: `${billsPercent}%`,
                        },
                    ]}
                />
            </View>
        );
    }

    return null;
}

const styles = StyleSheet.create({
    container: {
        width: 110,
        padding: 10,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
        backgroundColor: '#FFFFFF',

        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,

        elevation: 3,
    },

    amount: {
        fontSize: 18,
        fontWeight: 'bold',
    },

    summary: {
        padding: 30,
        gap: 5,
        height: 200,
        width: '80%',

        justifyContent: 'center',
        alignItems: 'flex-start',

        borderWidth: 1,
        borderColor: '#E9ECEF',
        borderRadius: 15,

        backgroundColor: '#FFFFFF',

        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,

        elevation: 3,
    },

    summaryAmount: {
        fontSize: 32,
        fontWeight: 'bold',
    },

    summaryRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },

    spendingCard: {
        borderColor: '#E9ECEF',
        borderWidth: 1,
        borderRadius: 10,

        width: 350,
        height: 80,

        padding: 10,

        justifyContent: 'center',
        alignItems: 'flex-start',

        backgroundColor: '#FFFFFF',

        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,

        elevation: 3,
    },

    cardAmount: {
        fontSize: 22,
        fontWeight: 'bold',
        position: 'absolute',
        right: 10,
    },

    title: {
        fontWeight: 'bold',
        fontSize: 16,
    },

    row: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 10,
    },

    icon: {
        position: 'absolute',
        left: 10,
    },

    progressBar: {
        height: 5,
        backgroundColor: '#4A90E2',
        marginTop: 10,
        borderRadius: 10,
    },
});

export default Card;
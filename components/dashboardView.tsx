import { StyleSheet, Text, View } from 'react-native';

import { Transaction } from '../interface/transactionInterface';

interface DashboardProps {
    transactions?: Transaction[];
}

function DashboardView({ transactions = [] }: DashboardProps) {

    // TOTAL INCOME
    const totalIncome = transactions
        .filter((item) => item.type === 'income')
        .reduce((sum, item) => sum + item.amount, 0);

    // TOTAL EXPENSES
    const totalExpenses = transactions
        .filter((item) => item.type === 'expense')
        .reduce((sum, item) => sum + item.amount, 0);

    // TOTAL BALANCE
    const totalBalance = totalIncome - totalExpenses;

    return (
        <View style={styles.container}>
            <View style={styles.main}>

                <Text style={styles.balanceTitle}>
                    Total Balance
                </Text>

                <Text style={styles.balanceAmount}>
                    ₱{totalBalance.toFixed(2)}
                </Text>

                <View style={styles.summaryContainer}>

                    <View style={styles.summaryBox}>
                        <Text style={styles.summaryTitle}>
                            Income
                        </Text>

                        <Text style={styles.incomeText}>
                            ₱{totalIncome.toFixed(2)}
                        </Text>
                    </View>

                    <View style={styles.summaryBox}>
                        <Text style={styles.summaryTitle}>
                            Expenses
                        </Text>

                        <Text style={styles.expenseText}>
                            ₱{totalExpenses.toFixed(2)}
                        </Text>
                    </View>

                </View>

            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: '#F8F9FA',
    },

    main: {
        padding: 20,
        backgroundColor: '#4A90E2',
        minHeight: 200,

        justifyContent: 'center',
        alignItems: 'center',

        gap: 15,

        borderRadius: 15,

        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 5,
    },

    balanceTitle: {
        fontSize: 28,
        color: '#FFF',
        fontWeight: '600',
    },

    balanceAmount: {
        fontSize: 38,
        color: '#FFF',
        fontWeight: 'bold',
    },

    summaryContainer: {
        width: '100%',

        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',

        marginTop: 10,
    },

    summaryBox: {
        alignItems: 'center',
    },

    summaryTitle: {
        fontSize: 18,
        color: '#FFF',
        fontWeight: '600',
    },

    incomeText: {
        fontSize: 24,
        color: '#D4FFCC',
        fontWeight: 'bold',
    },

    expenseText: {
        fontSize: 24,
        color: '#FFD6D6',
        fontWeight: 'bold',
    },
});

export default DashboardView;
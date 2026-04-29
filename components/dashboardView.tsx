import { StyleSheet, Text, View } from 'react-native';

import Card from '../components/card';

function DashboardView () {
    return (
        <View style={styles.container}>
            <View style={styles.main}>
                <Text style={{fontSize: 32}}>Total Balance</Text>
                <Text style={{fontSize: 32}}>P2413.51</Text>
                    <View style={styles.cardContainer}>
                    <Card 
                        title="Income"
                    />
                    <Card 
                        title="Expenses"
                    />
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: '#F8F9FA',
    },
    main: {
        padding: 20,
        backgroundColor: '#4A90E2',
        height: 200,
        display: 'flex', 
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 5,
        borderRadius: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 5,
    },
    cardContainer: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 20
    }
});

export default DashboardView;
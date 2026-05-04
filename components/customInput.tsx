import { StyleSheet, TextInput, View } from 'react-native';

import Fontisto from '@expo/vector-icons/Fontisto';

interface CustomInputProp {
    title: string,
    date?: string,
    setDate?: (text: string) => void
    amount?: string,
    setAmount?: (number: string) => void,
    description?: string,
    setDescription?: (desc: string) => void
}

function CustomInput ( { title, date, setDate, amount, setAmount, description, setDescription } : CustomInputProp) {
    if (title === 'amount') {
        return (
            <TextInput keyboardType='decimal-pad' placeholder='P 0.00' value={amount} onChangeText={setAmount} style={styles.container} />
        );
    } else if (title === 'date') {
        return (
            <View style={styles.container}>
                <TextInput
                    placeholder="MM/DD/YYYY"
                    value={date}
                    onChangeText={setDate}
                    style={{ flex: 1, height: '100%' }}
                />
                <Fontisto name="date" size={24} color="black" style={{position: 'absolute', right: 20}}/>
            </View>
        );
    } else if (title === 'description') {
        return (
            <TextInput placeholder='Enter description' value={description} onChangeText={setDescription} style={styles.container} />
        );
    } else if (title === 'email') {
        return (
            <TextInput 
                placeholder='Enter email' 
                value={description} 
                onChangeText={setDescription}
                keyboardType='email-address'
                autoCapitalize='none'
                style={styles.container} 
            />
        );
    } else if (title === 'password') {
        return (
            <TextInput 
                placeholder='Enter password' 
                value={description} 
                onChangeText={setDescription}
                secureTextEntry
                style={styles.container} 
            />
        );
    }
}

const styles = StyleSheet.create({
    container: {
        height: 50, 
        width: '100%',
        borderRadius: 10,
        backgroundColor: '#F8F9FA',
        borderWidth: 1,
        borderColor: '#E9ECEF',
        paddingLeft: 15,
        marginTop: 5,
        justifyContent: 'center',
        alignItems: 'flex-start',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    }
})
export default CustomInput;
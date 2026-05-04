import { Alert, StyleSheet, Text, View } from 'react-native';

import CustomButton from './customButton';
import CustomInput from './customInput';
import CustomModal from './customModal';

import { Picker } from '@react-native-picker/picker';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

interface BackendTransaction {
  type: string;
  category: string;
  amount: number;
  description: string;
  date: string;
}

interface AddItemViewProp {
    handleAdd: () => void;
    handleExit: () => void;
    onSuccess?: () => void;
}

// Backend URL from environment variable - update .env file with your PC's LAN IP
const BACKEND_BASE_URL = process.env.EXPO_PUBLIC_BACKEND_URL || 'http://localhost:8080';

function AddItemView ( { handleAdd, handleExit, onSuccess } : AddItemViewProp) {
    const { token } = useAuth();
    const [date , setDate] = useState(new Date().toISOString().split('T')[0]);
    const [amount, setAmount] = useState("");
    const [description, setDescription] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("Food");
    const [selectedType, setSelectedType] = useState("expense");
    const [showModal, setShowModal] = useState(false);

    function handleAmount () {
        const parseAmount = parseFloat(amount);

        if (isNaN(parseAmount)) {
            Alert.alert("Not a Number", "Please enter a valid numeric amount.");
            return undefined;
        }

        return parseAmount;
    }

    async function sendTransaction(transaction: BackendTransaction) {
        if (!token) {
            throw new Error('User not authenticated. Please log in.');
        }

        const response = await fetch(`${BACKEND_BASE_URL}/api/transactions`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify(transaction),
        });

        if (!response.ok) {
            const errorMessage = await response.text();
            throw new Error(errorMessage || 'Failed to save transaction.');
        }

        return response.text();
    }

    async function handleAddTransaction () {
        const parsedAmount = handleAmount();
        if (parsedAmount === undefined) return;

        const payload: BackendTransaction = {
            type: selectedType.toLowerCase(),
            category: selectedCategory,
            amount: parsedAmount,
            description,
            date,
        };

        try {
            await sendTransaction(payload);
            onSuccess?.();
            setShowModal(true);
            setTimeout(() => {
                setShowModal(false);
            }, 2000);
            setAmount('');
            setDescription('');
        } catch (error) {
            Alert.alert('Save failed', error instanceof Error ? error.message : 'Unable to save transaction');
        }
    }

    return (
        <View style={{position: 'absolute', top: 150}}>
            <View style={styles.container}>    
            <Text style={{fontSize: 22, fontWeight: 'bold'}}>Add Transaction</Text>
            <CustomButton 
                title="exit"
                handleAdd={handleAdd}
                handleExit={handleExit}
            />
            <Text style={{marginTop: 20}}>Type</Text>
            <View style={{display: 'flex', flexDirection: 'row', justifyContent: 'center', alignItems: 'center', width: '100%', gap: 5}}>
            <CustomButton 
                title='expense'
                onPress={() => setSelectedType('expense')}
            />
            <CustomButton 
                title='income'
                onPress={() => setSelectedType('income')}
            />
            </View>

            <Text style={{fontWeight: 'bold', marginTop: 10}}>Category</Text>
            <Picker style={{marginTop: 5}}
                selectedValue={selectedCategory}
                onValueChange={(category) => setSelectedCategory(category)}    
            >
                <Picker.Item label='Food' value='Food'/>
                <Picker.Item label='Transport' value='Transport'/>
                <Picker.Item label='Entertainment' value='Entertainment'/>
                <Picker.Item label='Bills' value='Bills'/>
            </Picker>

            <Text style={{fontWeight: 'bold', marginTop: 10}}>Amount</Text>
            <CustomInput title='amount'amount={amount} setAmount={setAmount}/>
            <Text style={{fontWeight: 'bold', marginTop: 10}}>Date</Text>
            <CustomInput title='date' date={date} setDate={setDate}/>

            <Text style={{fontWeight: 'bold', marginTop: 10}}>Description</Text>
            <CustomInput title='description' description={description} setDescription={setDescription}/>
            <CustomButton 
                title='addTransaction'
                handleAddTransaction={handleAddTransaction}
            />

            {showModal && (
                <CustomModal 
                title='Transaction'
                description='Success'
            />
            )}
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: '100%',
        backgroundColor: '#FFFFFF',
        borderTopRightRadius: 20,
        borderTopLeftRadius: 20,
        display: 'flex', 
        flexDirection: 'column',
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 5,
    }
});

export default AddItemView;
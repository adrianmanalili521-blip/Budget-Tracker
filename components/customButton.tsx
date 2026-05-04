import { Text, TouchableOpacity } from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';


interface CustomButtonProp {
    title: string,
    handleAdd?: () => void,
    handleExit?: () => void,
    handleAddTransaction?: () => void,
    onPress?: () => void,
}

function CustomButton ( { title, handleAdd, handleExit, handleAddTransaction, onPress } : CustomButtonProp ) {
    const buttonPress =
        title === 'add' ? handleAdd :
        title === 'exit' ? handleExit :
        title === 'addTransaction' ? (handleAddTransaction ?? onPress) :
        onPress;

    if (title === 'add') {
        return (
            <TouchableOpacity onPress={buttonPress} style={{height: 50, width: 50, borderRadius: 90, justifyContent: 'center', alignItems: 'center', backgroundColor: '#4A90E2', position: 'absolute', zIndex: 999, elevation: 5 , right: 20, bottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 4}}>
                <Ionicons name="add" size={24} color="black" />
            </TouchableOpacity>
        );
    } else if (title === 'exit') {
        return (
            <TouchableOpacity onPress={handleExit} style={{height: 30, width: 30, position: 'absolute', right: 10}} > 
                <Text style={{fontSize: 22}}>X</Text>
            </TouchableOpacity>
        );
    } else if (title === 'expense') {
        return (
            <TouchableOpacity onPress={buttonPress} style={{height: 50, width: 150, backgroundColor: '#FF6B6B', borderRadius: 10, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3}}>
                <Text>Expense</Text>
            </TouchableOpacity>
        );
    } else if (title === 'income') {
        return (
            <TouchableOpacity onPress={buttonPress} style={{height: 50, width: 150, backgroundColor: '#4A90E2', borderRadius: 10, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3}}>
                <Text>Income</Text>
            </TouchableOpacity>
        );
    } else if (title === 'addTransaction') {
        return (
            <TouchableOpacity onPress={buttonPress} style={{height: 50, width: '100%', backgroundColor: '#4A90E2', borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginTop: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3}}>
                <Text style={{fontSize: 22, fontWeight: 'bold', color: '#FFFFFF'}}>Add Transaction</Text>
            </TouchableOpacity>
        );
    } else if (title === 'login' || title === 'signup') {
        return (
            <TouchableOpacity onPress={buttonPress} style={{height: 50, width: '100%', backgroundColor: '#4A90E2', borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginTop: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3}}>
                <Text style={{fontSize: 18, fontWeight: 'bold', color: '#FFFFFF'}}>{title === 'login' ? 'Login' : 'Sign Up'}</Text>
            </TouchableOpacity>
        );
    }

    return null;
}

export default CustomButton;
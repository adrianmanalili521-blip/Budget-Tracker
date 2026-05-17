import { Text, TouchableOpacity } from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';

interface CustomButtonProp {
  title: string;
  handleAdd?: () => void;
  handleExit?: () => void;
  handleAddTransaction?: () => void;
  onPress?: () => void;
}

function CustomButton({
  title,
  handleAdd,
  handleExit,
  handleAddTransaction,
  onPress,
}: CustomButtonProp) {

  const buttonPress =
    title === 'add'
      ? handleAdd
      : title === 'exit'
      ? handleExit
      : title === 'addTransaction'
      ? (handleAddTransaction ?? onPress)
      : onPress;

  // ADD BUTTON
  if (title === 'add') {
    return (
      <TouchableOpacity
        onPress={buttonPress}
        style={{
          height: 50,
          width: 50,
          borderRadius: 90,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#4A90E2',
          position: 'absolute',
          zIndex: 999,
          elevation: 5,
          right: 20,
          bottom: 20,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.2,
          shadowRadius: 4,
        }}
      >
        <Ionicons name="add" size={24} color="white" />
      </TouchableOpacity>
    );
  }

  // EXIT BUTTON
  else if (title === 'exit') {
    return (
      <TouchableOpacity
        onPress={buttonPress}
        style={{
          height: 30,
          width: 30,
          position: 'absolute',
          right: 10,
        }}
      >
        <Text style={{ fontSize: 22 }}>X</Text>
      </TouchableOpacity>
    );
  }

  // EXPENSE BUTTON
  else if (title === 'expense') {
    return (
      <TouchableOpacity
        onPress={buttonPress}
        style={{
          height: 50,
          width: 150,
          backgroundColor: '#FF6B6B',
          borderRadius: 10,
          justifyContent: 'center',
          alignItems: 'center',
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 3,
        }}
      >
        <Text style={{ color: '#FFFFFF', fontWeight: 'bold' }}>
          Expense
        </Text>
      </TouchableOpacity>
    );
  }

  // INCOME BUTTON
  else if (title === 'income') {
    return (
      <TouchableOpacity
        onPress={buttonPress}
        style={{
          height: 50,
          width: 150,
          backgroundColor: '#4A90E2',
          borderRadius: 10,
          justifyContent: 'center',
          alignItems: 'center',
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 3,
        }}
      >
        <Text style={{ color: '#FFFFFF', fontWeight: 'bold' }}>
          Income
        </Text>
      </TouchableOpacity>
    );
  }

  // ADD TRANSACTION BUTTON
  else if (title === 'addTransaction') {
    return (
      <TouchableOpacity
        onPress={buttonPress}
        style={{
          height: 50,
          width: '100%',
          backgroundColor: '#4A90E2',
          borderRadius: 10,
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: 10,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 3,
        }}
      >
        <Text
          style={{
            fontSize: 22,
            fontWeight: 'bold',
            color: '#FFFFFF',
          }}
        >
          Add Transaction
        </Text>
      </TouchableOpacity>
    );
  }

  // LOGIN / SIGNUP BUTTON
  else if (title === 'login' || title === 'signup') {
    return (
      <TouchableOpacity
        onPress={buttonPress}
        style={{
          height: 50,
          width: '100%',
          backgroundColor: '#4A90E2',
          borderRadius: 10,
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: 10,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 3,
        }}
      >
        <Text
          style={{
            fontSize: 18,
            fontWeight: 'bold',
            color: '#FFFFFF',
          }}
        >
          {title === 'login' ? 'Login' : 'Sign Up'}
        </Text>
      </TouchableOpacity>
    );
  }

  // DELETE BUTTON
  else if (title === 'delete') {
    return (
      <TouchableOpacity
        onPress={buttonPress}
        style={{
          backgroundColor: '#DC3545',
          paddingVertical: 8,
          paddingHorizontal: 18,
          borderRadius: 8,
          marginTop: 10,
        }}
      >
        <Text
          style={{
            color: '#FFFFFF',
            fontWeight: 'bold',
          }}
        >
          Delete
        </Text>
      </TouchableOpacity>
    );
  }

  return null;
}

export default CustomButton;
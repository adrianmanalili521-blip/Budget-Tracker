import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../context/AuthContext';
import CustomButton from './customButton';
import CustomInput from './customInput';

export default function LoginScreen() {
  const { login, signup } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignup, setIsSignup] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleAuth = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      if (isSignup) {
        await signup(email, password);
        Alert.alert('Success', 'Account created! You are now logged in.');
      } else {
        await login(email, password);
        Alert.alert('Success', 'Logged in successfully!');
      }
    } catch (error) {
      Alert.alert(
        'Auth Error',
        error instanceof Error ? error.message : 'Authentication failed'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Budget Tracker</Text>
      <Text style={styles.subtitle}>
        {isSignup ? 'Create Account' : 'Login'}
      </Text>

      <View style={styles.form}>
        <Text style={styles.label}>Email</Text>
        <CustomInput
          title="email"
          description={email}
          setDescription={setEmail}
        />

        <Text style={styles.label}>Password</Text>
        <CustomInput
          title="password"
          description={password}
          setDescription={setPassword}
        />

        <CustomButton
          title={isSignup ? 'signup' : 'login'}
          onPress={handleAuth}
        />

        <TouchableOpacity
          onPress={() => setIsSignup(!isSignup)}
          style={styles.toggleButton}
        >
          <Text style={styles.toggleText}>
            {isSignup
              ? 'Already have an account? Login'
              : "Don't have an account? Sign up"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#4A90E2',
  },
  subtitle: {
    fontSize: 18,
    color: '#666',
    marginBottom: 30,
  },
  form: {
    width: '100%',
    maxWidth: 400,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 15,
    marginBottom: 5,
    color: '#333',
  },
  toggleButton: {
    marginTop: 20,
    alignItems: 'center',
  },
  toggleText: {
    color: '#4A90E2',
    fontSize: 14,
    textDecorationLine: 'underline',
  },
});

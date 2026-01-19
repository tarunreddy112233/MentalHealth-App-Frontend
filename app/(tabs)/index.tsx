import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import LoginContainer from '../../components/organisms/LoginContainer';
import api from '../api/axiosConfig';

export default function LoginScreen() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const handleLogin = async () => {
    try {
      const res = await api.post('/login', { email, password });

      if (res.data.token && res.data.userId) {
        await AsyncStorage.setItem('userId', res.data.userId);
        await AsyncStorage.setItem('token', res.data.token);
        await AsyncStorage.setItem('userName', res.data.name || '');

        setLoginError('');
        Alert.alert('Login Successful', `Welcome back ${res.data.name || ''}`);
        router.replace('/home');
      } else {
        setLoginError('Invalid login response.');
      }

    } catch (err: any) {
      const errorMsg = err.response?.data?.error || 'Please check credentials.';
      setLoginError(errorMsg);
      Alert.alert('Login failed', errorMsg);
    }
  };

  return (
    <View style={styles.screen}>
      <LoginContainer
        email={email}
        password={password}
        loginError={loginError}
        setEmail={setEmail}
        setPassword={setPassword}
        onLogin={handleLogin}
        onNavigateRegister={() => router.push('/registerScreen')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f9fafb',
    justifyContent: 'center',
  },
});

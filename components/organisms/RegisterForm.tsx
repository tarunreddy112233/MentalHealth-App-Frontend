import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import api from '../../app/api/axiosConfig';
import Button from '../atoms/Button';
import RegisterFormFields from '../molecules/RegisterFormFields';

export default function RegisterForm() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async () => {
    try {
      const res = await api.post('/register', {
        name,
        email,
        password,
        dob,
        height: Number(height),
        weight: Number(weight),
      });

      Alert.alert('Success', res.data.message);
      router.push('/');
    } catch (err: any) {
      Alert.alert('Error', err.response?.data?.error || 'Registration failed');
    }
  };

  return (
    <View style={styles.container}>
      <RegisterFormFields
        name={name}
        dob={dob}
        height={height}
        weight={weight}
        email={email}
        password={password}
        setName={setName}
        setDob={setDob}
        setHeight={setHeight}
        setWeight={setWeight}
        setEmail={setEmail}
        setPassword={setPassword}
      />

      <Button title="Register" onPress={handleRegister} />
      <Text
        style={styles.link}
        onPress={() => router.push('/')}
      >
        Already have an account? Login
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%', marginTop: 10 },
  link: {
    textAlign: 'center',
    marginTop: 12,
    color: '#1e3a8a',
    fontWeight: '600',
  },
});

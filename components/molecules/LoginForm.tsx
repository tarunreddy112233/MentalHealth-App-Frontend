import { StyleSheet, Text, View } from 'react-native';
import Button from '../atoms/Button';
import Input from '../atoms/Input';

type Props = {
  email: string;
  password: string;
  setEmail: (t: string) => void;
  setPassword: (t: string) => void;
  loginError: string;
  onLogin: () => void;
  onNavigateRegister: () => void;
};

export default function LoginForm({
  email,
  password,
  setEmail,
  setPassword,
  loginError,
  onLogin,
  onNavigateRegister,
}: Props) {
  return (
    <View>
      <Input
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      <Input
        placeholder="Password"
        value={password}
        secureTextEntry
        onChangeText={setPassword}
      />

      {loginError ? <Text style={styles.error}>{loginError}</Text> : null}

      <Button title="Login" onPress={onLogin} />

      <Text style={styles.footerText}>
        Don’t have an account?{' '}
        <Text style={styles.link} onPress={onNavigateRegister}>
          Register
        </Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  footerText: {
    textAlign: 'center',
    marginTop: 18,
    color: '#333',
    fontSize: 15,
  },
  link: {
    color: '#1e3a8a',
    fontWeight: '700',
  },
  error: {
    color: 'red',
    textAlign: 'center',
    marginBottom: 5,
    fontWeight: '500',
  }
});

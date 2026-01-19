import { StyleSheet, Text, View } from 'react-native';
import Title from '../atoms/Title';
import LoginForm from '../molecules/LoginForm';

type Props = {
  email: string;
  password: string;
  loginError: string;
  setEmail: (t: string) => void;
  setPassword: (t: string) => void;
  onLogin: () => void;
  onNavigateRegister: () => void;
};

export default function LoginContainer({
  email,
  password,
  loginError,
  setEmail,
  setPassword,
  onLogin,
  onNavigateRegister,
}: Props) {
  return (
    <View style={styles.container}>
      <Title text="Welcome Back" />
      <Text style={styles.subtitle}>Login to Citizen Health Care</Text>

      <LoginForm
        email={email}
        password={password}
        setEmail={setEmail}
        setPassword={setPassword}
        loginError={loginError}
        onLogin={onLogin}
        onNavigateRegister={onNavigateRegister}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 25,
    gap: 12,
  },
  subtitle: {
    textAlign: 'center',
    color: '#555',
    marginBottom: 20,
    fontSize: 16,
  },
});

import { StyleSheet, Text, View } from 'react-native';
import Title from '../components/atoms/Title';
import RegisterForm from '../components/organisms/RegisterForm';

export default function RegisterScreen() {
  return (
    <View style={styles.screen}>
      <Title text="Create Account" />
      <Text style={styles.subtitle}>Join Citizen Health Care</Text>
      <RegisterForm />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f9fafb',
    padding: 25,
    justifyContent: 'center',
  },
  subtitle: {
    textAlign: 'center',
    color: '#555',
    marginBottom: 15,
    fontSize: 16,
  },
});

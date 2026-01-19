import Input from '../atoms/Input';

type Props = {
  name: string;
  dob: string;
  height: string;
  weight: string;
  email: string;
  password: string;
  setName: (v: string) => void;
  setDob: (v: string) => void;
  setHeight: (v: string) => void;
  setWeight: (v: string) => void;
  setEmail: (v: string) => void;
  setPassword: (v: string) => void;
};

export default function RegisterFormFields(props: Props) {
  return (
    <>
      <Input placeholder="Name" value={props.name} onChangeText={props.setName} />
      <Input
        placeholder="Date of Birth (YYYY-MM-DD)"
        value={props.dob}
        onChangeText={props.setDob}
      />
      <Input
        placeholder="Height (cm)"
        value={props.height}
        onChangeText={props.setHeight}
        keyboardType="numeric"
      />
      <Input
        placeholder="Weight (kg)"
        value={props.weight}
        onChangeText={props.setWeight}
        keyboardType="numeric"
      />
      <Input
        placeholder="Email"
        value={props.email}
        onChangeText={props.setEmail}
        keyboardType="email-address"
      />
      <Input
        placeholder="Password"
        secureTextEntry
        value={props.password}
        onChangeText={props.setPassword}
      />
    </>
  );
}

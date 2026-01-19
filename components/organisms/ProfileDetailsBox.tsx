import React from 'react';
import { StyleSheet, View } from 'react-native';
import TextAtom from '../atoms/TextAtom';
import DetailItem from '../molecules/DetailItem';

interface ProfileDetailsBoxProps {
  user: any;
}

export default function ProfileDetailsBox({ user }: ProfileDetailsBoxProps) {
  return (
    <View style={styles.box}>
      <TextAtom style={styles.title}>User Details</TextAtom>
      <DetailItem label="Email:" value={user?.email} />
      <DetailItem label="Date of Birth:" value={user?.dob} />
      <DetailItem label="Height:" value={user?.height ? `${user.height} cm` : ''} />
      <DetailItem label="Weight:" value={user?.weight ? `${user.weight} kg` : ''} />
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginTop: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  title: { fontSize: 18, fontWeight: '600', color: '#1e3a8a', marginBottom: 10 },
});

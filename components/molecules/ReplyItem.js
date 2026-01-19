import { Text, View } from 'react-native';

export default function ReplyItem({ reply }) {
  return (
    <View style={{ marginLeft: 10, marginTop: 5 }}>
      <Text>{reply.userName}</Text>
      <Text style={{ fontSize: 12 }}>{reply.message}</Text>
    </View>
  );
}

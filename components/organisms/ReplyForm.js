// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { useState } from 'react';
// import { View } from 'react-native';
// import api from '../../app/api/axiosConfig';
// import Button from '../atoms/Button';
// import Input from '../atoms/Input';

// export default function ReplyForm({ postId, onReply }) {
//   const [message, setMessage] = useState('');

//   const handleReply = async () => {
//     const userId = await AsyncStorage.getItem('userId');
//     if (!message) return;

//     try {
//       await api.post(`/posts/${postId}/replies`, { userId, userName, message });
//       setMessage('');
//       onReply();
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   return (
//     <View style={{ marginTop: 10 }}>
//       <Input value={message} onChangeText={setMessage} placeholder="Write a reply..." />
//       <Button title="Reply" onPress={handleReply} />
//     </View>
//   );
// }


import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState } from 'react';
import { View } from 'react-native';
import api from '../../app/api/axiosConfig';
import Button from '../atoms/Button';
import Input from '../atoms/Input';

export default function ReplyForm({ postId, onReply }) {
  const [message, setMessage] = useState('');

  const handleReply = async () => {
    const userName = await AsyncStorage.getItem('userName'); // ✅ CHANGED (was userId)
    if (!message || !userName) return; // ✅ ensure both are valid

    try {
      await api.post(`/posts/${postId}/replies`, { userName, message }); // ✅ userName only
      setMessage('');
      onReply(); // refresh replies
    } catch (err) {
      console.error('Failed to send reply:', err);
      setMessage('');
      onReply(); // refresh replies
      // ⭐️ ADDED MODERATION HANDLING ⭐️
      if (err.response && err.response.status === 403) {
        // Access the custom message sent by the Node.js controller
        const errorMessage = err.response.data.message || "Your reply was blocked by the safety moderator.";
        alert(`🚨 Reply Blocked:\n${errorMessage}`);
      } else {
        // Handle other non-moderation errors
        alert('Failed to send reply. Please try again later.');
      }
    }
  };

  return (
    <View style={{ marginTop: 10 }}>
      <Input
        value={message}
        onChangeText={setMessage}
        placeholder="Write a reply..."
      />
      <Button title="Reply" onPress={handleReply} />
    </View>
  );
}

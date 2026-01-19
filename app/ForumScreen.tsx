import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import api from './api/axiosConfig'; // relative to ForumScreen.jsx
import Button from '../components/atoms/Button';
import Input from '../components/atoms/Input';
import PostList from '../components/organisms/PostList';


export default function ForumScreen() {
  const [message, setMessage] = useState('');
  const [posts, setPosts] = useState([]);
  const [userId, setUserId] = useState('');

  useEffect(() => {
    AsyncStorage.getItem('userId').then(id => setUserId(id));
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await api.get('/posts');
      setPosts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

//   const handlePost = async () => {
//     if (!message) return;
//     try {
//       await api.post('/posts', { userId, message });
//       setMessage('');
//       fetchPosts();
//     } catch (err) {
//       console.error(err);
//     }
//   };

const handlePost = async () => {
  try {
    // const message = postText.trim();
    // const userId = await AsyncStorage.getItem('userId');
    console.log('Message before posting:', message);
    const userName = await AsyncStorage.getItem('userName'); 

    if (!userName || !message) {
      alert('Message cannot be empty.');
      return;
    }

    const res = await api.post('/posts', {
      userName,
      message,
    });

    setMessage(''); // clear input
    fetchPosts(); // refresh posts list
  } catch (err: any) {
    console.error('Failed to post message:', err);
    setMessage(''); // clear input
    fetchPosts(); // refresh posts list
    // ⭐️ ADDED MODERATION HANDLING ⭐️
      if (err.response && err.response.status === 403) {
        // If the error is a 403 Forbidden (from moderation)
        const errorMessage = err.response.data.message || "Your post was blocked by the safety moderator.";
        alert(`🚨 Post Blocked:\n${errorMessage}`);
      } else {
        // For all other errors (500, network issues, etc.)
        alert('Failed to post message. Please try again later.');
      }
  }
};


  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Input value={message} onChangeText={setMessage} placeholder="Write a new post..." />
      <Button title="Post" onPress={handlePost} />
      <PostList posts={posts} refreshPosts={fetchPosts} />
    </View>
  );
}

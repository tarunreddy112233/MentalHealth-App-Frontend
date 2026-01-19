import axios from 'axios';
import { Platform } from 'react-native';

// 🔹 Detect correct base URL depending on platform
let BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:5100';

// For Android emulator, use 10.0.2.2 to reach local machine
if (Platform.OS === 'android') {
  BASE_URL = process.env.EXPO_PUBLIC_API_URL?.replace('localhost', '192.168.56.1') || 'http://10.0.2.2:5000';
}

// For iOS simulator, localhost works fine
// For web (Expo web), localhost also works fine

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;

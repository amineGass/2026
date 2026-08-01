import { Platform } from 'react-native';

function getDefaultApiUrl() {
  if (Platform.OS === 'android') {
    return 'http://10.0.2.2:3000';
  }

  return 'http://192.168.136.1:3000';
}

const configuredApiUrl = process.env.EXPO_PUBLIC_API_URL?.trim() || getDefaultApiUrl();

export const API_BASE_URL = configuredApiUrl.replace(/\/$/, '');
export const API_PREFIX = `${API_BASE_URL}/api`;

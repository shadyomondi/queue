import api from './config';
// @ts-ignore - AsyncStorage types are included in the package
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  role: 'student' | 'teacher' | 'parent' | 'staff' | 'admin';
  phone?: string;
  studentId?: string;
  grade?: string;
  department?: 'administration' | 'finance' | 'counseling' | 'library' | 'general';
  children?: string[]; // Array of student IDs for parents
}

export interface LoginData {
  email: string;
  password: string;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'student' | 'teacher' | 'parent' | 'staff' | 'admin';
  department?: string;
  phone?: string;
  studentId?: string;
  grade?: string;
  children?: any[];
  isActive: boolean;
  createdAt: string;
}

export interface AuthResponse {
  status: string;
  message: string;
  data: {
    user: User;
    token: string;
  };
}

export interface ProfileUpdateData {
  name?: string;
  phone?: string;
}

export interface PasswordChangeData {
  currentPassword: string;
  newPassword: string;
}

/**
 * Register a new user
 */
export const register = async (data: RegisterData): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>('/auth/register', data);
  
  // Save token and user to AsyncStorage
  if (response.data.data.token) {
    await AsyncStorage.setItem('authToken', response.data.data.token);
    await AsyncStorage.setItem('user', JSON.stringify(response.data.data.user));
  }
  
  return response.data;
};

/**
 * Login user
 */
export const login = async (data: LoginData): Promise<AuthResponse> => {
  try {
    console.log('API: Sending login request to:', api.defaults.baseURL + '/auth/login');
    console.log('API: Login data:', { email: data.email, password: '***' });
    
    const response = await api.post<AuthResponse>('/auth/login', data);
    
    console.log('API: Login response received:', response.data);
    
    // Save token and user to AsyncStorage
    if (response.data.data.token) {
      await AsyncStorage.setItem('authToken', response.data.data.token);
      await AsyncStorage.setItem('user', JSON.stringify(response.data.data.user));
      console.log('API: Token and user saved to AsyncStorage');
    }
    
    return response.data;
  } catch (error: any) {
    console.error('API: Login request failed:', error);
    if (error.code === 'ECONNREFUSED' || error.message.includes('Network Error')) {
      throw new Error('Cannot connect to server. Please check if the backend is running.');
    }
    throw error;
  }
};

/**
 * Logout user
 */
export const logout = async (): Promise<void> => {
  await AsyncStorage.removeItem('authToken');
  await AsyncStorage.removeItem('user');
};

/**
 * Get current authenticated user
 */
export const getCurrentUser = async (): Promise<{ status: string; data: { user: User } }> => {
  const response = await api.get('/auth/me');
  return response.data;
};

/**
 * Update user profile
 */
export const updateProfile = async (data: ProfileUpdateData): Promise<{ status: string; message: string; data: { user: User } }> => {
  const response = await api.put('/auth/profile', data);
  
  // Update user in AsyncStorage
  if (response.data.data.user) {
    await AsyncStorage.setItem('user', JSON.stringify(response.data.data.user));
  }
  
  return response.data;
};

/**
 * Change password
 */
export const changePassword = async (data: PasswordChangeData): Promise<{ status: string; message: string }> => {
  const response = await api.put('/auth/change-password', data);
  return response.data;
};

/**
 * Get stored token
 */
export const getStoredToken = async (): Promise<string | null> => {
  return await AsyncStorage.getItem('authToken');
};

/**
 * Get stored user
 */
export const getStoredUser = async (): Promise<User | null> => {
  const userStr = await AsyncStorage.getItem('user');
  return userStr ? JSON.parse(userStr) : null;
};

import api from './api';
import type { Credentials, AuthResponse } from '../types';

export const loginUser = async (credentials: Credentials): Promise<AuthResponse> => {
  const response = await api.post('/auth/login', credentials);
  return response.data;
};

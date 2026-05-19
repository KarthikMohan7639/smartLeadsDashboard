import { createContext } from 'react';

interface AuthContextType {
  token: string | null;
  role: string | null;
  name: string | null;
  login: (token: string, role: string, name: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

export const AuthContext = createContext<AuthContextType>({
  token: null,
  role: null,
  name: null,
  login: () => {},
  logout: () => {},
  isAuthenticated: false,
});


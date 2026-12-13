
import { createContext, useContext, useState } from 'react';
import { login as loginRequest } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    const storedAuth = sessionStorage.getItem('carRentalAuth');
    return storedAuth ? JSON.parse(storedAuth) : null;
  });

  const login = async (credentials) => {
    const response = await loginRequest(credentials);

    const userData = {
      token: response.token,
      username: response.username,
      role: response.role,
    };

    sessionStorage.setItem('carRentalAuth', JSON.stringify(userData));
    sessionStorage.setItem('token', response.token);

    setAuth(userData);

    return userData;
  };

  const logout = () => {
    sessionStorage.removeItem('carRentalAuth');
    sessionStorage.removeItem('token');
    setAuth(null);
  };

  return (
    <AuthContext.Provider
      value={{
        auth,
        login,
        logout,
        isAuthenticated: Boolean(auth?.token),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return context;
}

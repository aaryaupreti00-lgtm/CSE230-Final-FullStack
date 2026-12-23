import { createContext, useEffect, useState } from 'react';
import apiClient from '../api/apiClient';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // The token stays in memory only, not in localStorage
  const [token, setToken] = useState(null);

  const login = (newToken) => {
    apiClient.defaults.headers.common.Authorization = `Bearer ${newToken}`;
    setToken(newToken);
  };

  const logout = () => {
    delete apiClient.defaults.headers.common.Authorization;
    setToken(null);
  };

  // Log out automatically if the server says the token expired
  useEffect(() => {
    const id = apiClient.interceptors.response.use(
      (res) => res,
      (err) => {
        if (err.response?.status === 401) logout();
        return Promise.reject(err);
      }
    );
    return () => apiClient.interceptors.response.eject(id);
  }, []);

  return (
    <AuthContext.Provider value={{ token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

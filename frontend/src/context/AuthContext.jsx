import { createContext, useContext, useState } from 'react';
import api from '../api/axios';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [username, setUsername] = useState(localStorage.getItem('username'));

  const saveLogin = (data) => {
    localStorage.setItem('token', data.token);
    localStorage.setItem('username', data.username);
    setUsername(data.username);
  };

  const login = async (usernameInput, password) => {
    const res = await api.post('/auth/login', { username: usernameInput, password: password });
    saveLogin(res.data);
  };

  const register = async (usernameInput, password) => {
    const res = await api.post('/auth/register', { username: usernameInput, password: password });
    saveLogin(res.data);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    setUsername(null);
  };

  return (
    <AuthContext.Provider value={{ username, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
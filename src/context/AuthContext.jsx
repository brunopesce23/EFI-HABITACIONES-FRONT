import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { login as apiLogin, register as apiRegister } from '../services/auth';

export const AuthContext = createContext(null);

// decode JWT -> payload.user
function decodeToken(token) {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload?.user || null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token') || '');
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  });

  useEffect(() => {
    if (token && !user) {
      const u = decodeToken(token);
      if (u) {
        setUser(u);
        localStorage.setItem('user', JSON.stringify(u));
      }
    }
  }, [token]);

  const iniciarSesion = async (email, password) => {
    const res = await apiLogin(email, password);
    const t = res?.token;
    if (t) {
      const u = decodeToken(t);
      setToken(t);
      setUser(u);
      localStorage.setItem('token', t);
      localStorage.setItem('user', JSON.stringify(u));
    }
    return res;
  };

  const registrar = (payload) => apiRegister(payload);

  const cerrarSesion = () => {
    setToken('');
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  const value = useMemo(
    () => ({
      token,
      user,
      rol: user?.rol || null,
      iniciarSesion,
      registrar,
      cerrarSesion,
      autenticado: Boolean(token && user),
    }),
    [token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}

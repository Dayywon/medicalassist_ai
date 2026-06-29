import { createContext, useContext, useMemo, useState } from "react";
import api from "../api/client.js";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("medassist_user");
    try {
      return stored ? JSON.parse(stored) : null;
    } catch {
      localStorage.removeItem("medassist_user");
      localStorage.removeItem("medassist_token");
      return null;
    }
  });
  const [token, setToken] = useState(() => localStorage.getItem("medassist_token"));

  const persistSession = (payload) => {
    setUser(payload.user);
    setToken(payload.token);
    localStorage.setItem("medassist_user", JSON.stringify(payload.user));
    localStorage.setItem("medassist_token", payload.token);
  };

  const login = async (credentials) => {
    const { data } = await api.post("/auth/login", credentials);
    persistSession(data);
  };

  const register = async (profile) => {
    const { data } = await api.post("/auth/register", profile);
    persistSession(data);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("medassist_user");
    localStorage.removeItem("medassist_token");
  };

  const value = useMemo(
    () => ({ user, token, isAuthenticated: Boolean(token), login, register, logout }),
    [user, token]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);

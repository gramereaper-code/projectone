import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("dowerglen_token"));
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("dowerglen_user");
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [loading, setLoading] = useState(Boolean(token));

  useEffect(() => {
    async function loadProfile() {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const { data } = await api.get("/auth/me");
        setUser(data.user);
        localStorage.setItem("dowerglen_user", JSON.stringify(data.user));
      } catch (error) {
        logout();
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, [token]);

  function persistSession(authToken, authUser) {
    setToken(authToken);
    setUser(authUser);
    localStorage.setItem("dowerglen_token", authToken);
    localStorage.setItem("dowerglen_user", JSON.stringify(authUser));
  }

  async function login(credentials) {
    const { data } = await api.post("/auth/login", credentials);
    persistSession(data.token, data.user);
    return data.user;
  }

  async function register(payload) {
    const { data } = await api.post("/auth/register", payload);
    persistSession(data.token, data.user);
    return data.user;
  }

  function logout() {
    setToken(null);
    setUser(null);
    localStorage.removeItem("dowerglen_token");
    localStorage.removeItem("dowerglen_user");
  }

  const value = useMemo(
    () => ({ token, user, loading, isAuthenticated: Boolean(token && user), login, register, logout }),
    [token, user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}

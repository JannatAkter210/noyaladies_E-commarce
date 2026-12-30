// Logged-in user er global state
import { createContext, useEffect, useState } from "react";
import { TOKEN_KEY } from "@/api/axios";
import { authService } from "./authService";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(() => !!localStorage.getItem(TOKEN_KEY));

  const clearSession = () => {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  };

  useEffect(() => {
    window.addEventListener("auth:expired", clearSession);
    // Page reload korle saved token diye user ke abar ani
    if (localStorage.getItem(TOKEN_KEY)) {
      authService.me().then(setUser).catch(() => {}).finally(() => setLoading(false));
    }
    return () => window.removeEventListener("auth:expired", clearSession);
  }, []);

  const saveSession = ({ user, token }) => {
    localStorage.setItem(TOKEN_KEY, token);
    setUser(user);
  };

  const login = async (body) => saveSession(await authService.login(body));
  const register = async (body) => saveSession(await authService.register(body));
  const logout = async () => {
    await authService.logout().catch(() => {});
    clearSession();
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

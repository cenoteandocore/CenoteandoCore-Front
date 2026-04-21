import { createContext, useEffect, useState } from "react";
import { getToken, clearToken } from "../utils/token";
import { me } from "./authService";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuth, setIsAuth] = useState(!!getToken());
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      try {
        if (getToken()) {
          const u = await me();
          setUser(u);
          setIsAuth(true);
        }
      } catch {
        clearToken();
        setIsAuth(false);
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  const logout = () => {
    clearToken();
    setUser(null);
    setIsAuth(false);
  };

  return (
    <AuthContext.Provider value={{ isAuth, user, loading, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
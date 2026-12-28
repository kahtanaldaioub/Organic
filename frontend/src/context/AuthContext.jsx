// @refresh reset
import { useEffect, useState } from "react";
import { AuthContext } from "./contexts";
import LoadingState from "../components/LoadingState";
import { login as loginUser, register as registerUser } from "../services/authService";
import {
  getStoredJson,
  getStoredValue,
  removeStoredValue,
  setStoredJson,
  setStoredValue,
} from "../utils/storage";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(getStoredValue("token") || null);
  const [loading, setLoading] = useState(true);

  // ✅ Load user from localStorage on startup
  useEffect(() => {
    const loadUser = async () => {
      try {
        const storedUser = getStoredJson("user");
        if (storedUser && token) {
          setUser(storedUser);
        } else {
          setUser(null);
        }
      } catch (err) {
        console.error("❌ Error restoring auth state:", err);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    loadUser();
  }, [token]);

  // ✅ LOGIN
  const login = async (email, password) => {
    try {
      const { token, user } = await loginUser(email, password);
      setStoredValue("token", token);
      setStoredJson("user", user);
      setUser(user);
      setToken(token);
      return true;
    } catch (err) {
      console.error("Login failed:", err.response?.data || err.message);
      return false;
    }
  };

  // ✅ REGISTER
  const register = async (name, email, password, role) => {
    try {
      const { token, user } = await registerUser(name, email, password, role);
      if (!token || !user) {
        throw new Error("Registration response was incomplete");
      }
      setStoredValue("token", token);
      setStoredJson("user", user);
      setUser(user);
      setToken(token);
      return true;
    } catch (err) {
      const message =
        err.response?.data?.error ||
        err.response?.data?.message ||
        err.message ||
        "Registration failed";
      console.error("❌ Registration failed:", message);
      throw new Error(message);
    }
  };

  // ✅ LOGOUT
  const logout = () => {
    removeStoredValue("token");
    removeStoredValue("user");
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        register,
        logout,
        loading, 
      }}
    >
      {/* Prevent UI flicker while restoring auth */}
      {loading ? (
        <LoadingState fullScreen label="Restoring your session..." />
      ) : (
        children
      )}
    </AuthContext.Provider>
  );
};

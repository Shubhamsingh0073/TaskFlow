
import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const AuthContext = createContext(null);

const API_URL = import.meta.env.VITE_API_URL;

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check whether user is already logged in
  const checkAuth = async () => {
    try {
      const response = await axios.get(`${API_URL}/current-user`, {
        withCredentials: true,
      });

      setUser(response.data.data);
    } catch (error) {
      setUser(null);
      console.log(error);
      
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  // Login
  const login = async (credentials) => {
    const response = await axios.post(
      `${API_URL}/login`,
      credentials,
      { withCredentials: true }
    );

    setUser(response.data.data.user);
    return response.data;
  };

  // Logout
  const logout = async () => {
    try {
      await axios.post(
        `${API_URL}/logout`,
        {},
        { withCredentials: true }
      );

      setUser(null);
    } catch (error) {
      console.error("Logout failed:", error);
      throw error;
    }
  };

  const value = {
    user,
    setUser,
    loading,
    login,
    logout,
    checkAuth,
    isAuthenticated: Boolean(user),
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

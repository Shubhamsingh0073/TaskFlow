
import { createContext, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


export const AuthContext = createContext(null);

const API_URL = import.meta.env.VITE_API_URL;

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Check whether user is already logged in
  const checkAuth = async () => {
    try {
      const response = await axios.get(`${API_URL}users/auth/current-user`, {
        withCredentials: true,
      });
      // const projectDetails = await axios.get(`${API_URL}projects/all-projects`, {
      //   withCredentials: true,
      // });

      setUser(response.data?.data);
    } catch (error) {
      setUser(null);
      console.log(error);
      
    } finally {
      setLoading(false);
    }
  };

  // useEffect(() => {
  //   checkAuth();
  // }, []);

  useEffect(() => {
  const publicPaths = ["/login", "/register"];
  if (!publicPaths.includes(window.location.pathname)) {
    checkAuth();
  } else {
    setLoading(false);
  }
}, []);


  // Login
  const login = async (credentials) => {
    const response = await axios.post(
      `${API_URL}users/auth/login`,
      credentials,
      { withCredentials: true }
    );
    
  const loggedInUser = response.data?.data?.user || response.data?.data;
  checkAuth()
  setUser(loggedInUser);
  navigate("/dashboard", { replace: true });
  return response.data;
};

  // Logout
  const logout = async () => {
    try {
      await axios.post(
        `${API_URL}users/auth/logout`,
        {},
        { withCredentials: true }
      );
      navigate("/login")

      setUser(null);
    } catch (error) {
      console.error("Logout failed:", error);
      throw error;
    }
  };

  const currentUser = async()=>{
    try {
      const response = await axios.get(`${API_URL}users/auth/current-user`,
        {withCredentials:true})

        setUser(response.data.data.user);
        return response.data;
    } catch (error) {
      throw new error("unable to get user details")
    }
  }

  const value = {
    user,
    setUser,
    loading,
    login,
    logout,
    checkAuth,
    currentUser,
    isAuthenticated: Boolean(user),
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

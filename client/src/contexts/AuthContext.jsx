import { createContext } from "react";
import api from "../api/api.js";
import { successToast } from "../utils/toast.js";
import { errorToast } from "../utils/toast.js";
import { useState } from "react";
import { useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);

  async function getUser(){
    setLoading(true);
    try {
        const response = await api.get('/auth/getMe');
        console.log("User fetched successfully:", response.data);
        successToast(response.data.message);
        setUser(response.data.data);
    } catch (error) {
        console.error("Error fetching user:", error);
        errorToast("Failed to fetch user data.");
        return null;
    } finally {
        setLoading(false);
    }
  }

  useEffect(() => {
    getUser();
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, loading, setLoading, getUser }}>
      {children}
    </AuthContext.Provider>
  );
}
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { USER_KEY } from "../constant";

export const useAuth = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem(USER_KEY);
    return stored ? JSON.parse(stored) : null;
  });

  const isAuthenticated = !!user;

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem(USER_KEY, JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(USER_KEY);
    navigate("/login");
  };

  const requireAuth = () => {
    if (!isAuthenticated) {
      navigate("/login");
    }
  };

  const getUser = () => {
    return user;
  };

  return {
    user,
    isAuthenticated,
    login,
    logout,
    requireAuth,
    getUser,
  };
};

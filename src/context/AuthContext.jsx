import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

const getRoleFromToken = (jwtToken) => {
  if (!jwtToken) {
    return null;
  }

  try {
    const payload = JSON.parse(
      atob(
        jwtToken
          .split(".")[1]
          .replace(/-/g, "+")
          .replace(/_/g, "/")
      )
    );

    return payload.role || null;

  } catch (error) {
    console.error("Failed to read JWT role:", error);
    return null;
  }
};

export const AuthProvider = ({ children }) => {

  const [token, setToken] = useState(
    localStorage.getItem("token")
  );

  const [role, setRole] = useState(
    getRoleFromToken(localStorage.getItem("token"))
  );

  const login = (jwtToken) => {

    localStorage.setItem("token", jwtToken);

    setToken(jwtToken);
    setRole(getRoleFromToken(jwtToken));
  };

  const logout = () => {

    localStorage.removeItem("token");

    setToken(null);
    setRole(null);
  };

  const isAuthenticated = !!token;

  return (
    <AuthContext.Provider
      value={{
        token,
        role,
        login,
        logout,
        isAuthenticated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
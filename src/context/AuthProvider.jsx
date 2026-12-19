import { useState } from "react";
import AuthContext from "./AuthContext";

export default function AuthProvider({ children }) {
  const [loggedUser, setLoggedUser] = useState(() => {
    const savedUser = localStorage.getItem("userData");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  function loginUser(user) {
    localStorage.setItem("userData", JSON.stringify(user));
    setLoggedUser(user);
  }

  function logoutUser() {
    localStorage.removeItem("userData");
    setLoggedUser(null);
  }

  return (
    <AuthContext.Provider value={{ loggedUser, loginUser, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
}

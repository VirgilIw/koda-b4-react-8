import React from "react";
import AuthContext from "./AuthContext";

const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);
  const [userEmail, setUserEmail] = React.useState(null);
  const [isLoading, setIsLoading] = React.useState(true); //

  React.useEffect(() => {
    const storedEmail = window.localStorage.getItem("email");
    if (storedEmail) {
      setIsLoggedIn(true);
      setUserEmail(storedEmail);
    }
    setIsLoading(false);
  }, []);

  const login = (email) => {
    setIsLoggedIn(true);
    setUserEmail(email);
    window.localStorage.setItem("email", email);
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUserEmail(null);
    window.localStorage.removeItem("email");
  };

  const authContextValue = {
    isLoggedIn,
    userEmail,
    isLoading,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={authContextValue}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

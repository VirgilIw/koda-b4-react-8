import React from "react";

const AuthContext = React.createContext({
  isLoggedIn: false,
  userEmail: null,
  isLoading: true,
  login: () => {},
  logout: () => {},
});

export default AuthContext;

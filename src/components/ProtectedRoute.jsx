import React from "react";
import { Navigate } from "react-router-dom";
import AuthContext from "../context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { isLoggedIn, isLoading } = React.useContext(AuthContext);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 text-gray-700 text-xl font-semibold">
        Memuat...
      </div>
    );
  }

  if (!isLoggedIn) {
    return <Navigate to="/login-page" replace />;
  }

  return children;
};

export default ProtectedRoute;

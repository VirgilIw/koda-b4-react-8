import React from "react";
import AuthContext from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const { userEmail, logout } = React.useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login-page");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl p-8 md:p-12 text-center max-w-2xl w-full transform transition-all duration-500 hover:scale-105">
        <h1 className="text-4xl md:text-5xl font-extrabold text-indigo-800 mb-6 leading-tight">
          Halo, <span className="text-purple-700">{userEmail}!</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-700 mb-8 font-medium">
          Selamat datang kembali di dashboard Anda. Kami senang melihat Anda!
        </p>
        <p className="text-sm text-gray-500 mb-10 italic">
          Anda berhasil masuk dengan email: {userEmail}
        </p>
        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 ease-in-out transform hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-red-300"
        >
          Logout
        </button>
        <div className="mt-12 text-gray-400 text-xs">
          <p>© 2025 Aplikasi Keren. Hak Cipta Dilindungi Undang-Undang.</p>
        </div>
      </div>
    </div>
  );
};

export default HomePage;

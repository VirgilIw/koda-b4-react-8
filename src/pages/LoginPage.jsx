import React from "react";
import { useNavigate } from "react-router-dom";
import AuthContext from "../context/AuthContext";

const LoginPage = () => {
  const [showPassword, setShowPassword] = React.useState(false);
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [emailError, setEmailError] = React.useState("");
  const [passwordError, setPasswordError] = React.useState("");

  const { login, isLoggedIn } = React.useContext(AuthContext);
  const navigate = useNavigate();

  React.useEffect(() => {
    if (isLoggedIn) {
      navigate("/");
    }
  }, [isLoggedIn, navigate]);

  const handleTogglePasswordVisibility = () => {
    setShowPassword((prevShowPassword) => !prevShowPassword);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let isValid = true;

    if (email.trim() === "") {
      setEmailError("Email tidak boleh kosong.");
      isValid = false;
    } else if (!email.includes("@")) {
      setEmailError("Format email tidak valid (harus ada '@').");
      isValid = false;
    } else {
      setEmailError("");
    }

    if (password.trim() === "") {
      setPasswordError("Password tidak boleh kosong.");
      isValid = false;
    } else if (password.length < 6) {
      setPasswordError("Password minimal 6 karakter.");
      isValid = false;
    } else {
      setPasswordError("");
    }

    if (isValid) {
      alert("Login Berhasil!");
      login(email);
    } else {
      console.log("Formulir memiliki error. Mohon perbaiki.");
    }
  };

  return (
    <div className="w-full min-h-screen grid grid-cols-1 md:grid-cols-[60%_40%] bg-gray-100 font-sans antialiased">
      <div className="hidden md:flex items-center justify-center p-8 bg-gradient-to-br from-indigo-500 to-purple-600">
        <img
          src="/login.svg"
          alt="Login illustration"
          className="max-h-full max-w-full object-contain"
        />
      </div>

      <div className="flex items-center justify-center p-4 min-h-screen">
        <div className="flex flex-col items-center pt-8 p-6 bg-[#ffb524] text-[#050f4b] rounded-3xl shadow-xl w-full max-w-md">
          <h1 className="text-2xl font-extrabold mb-6 text-center">
            Login To Continue ✨
          </h1>
          <form className="w-full" onSubmit={handleSubmit}>
            <div className="mb-4">
              <label htmlFor="email" className="sr-only">
                Email
              </label>
              <input
                id="email"
                type="text"
                placeholder="Write your Email"
                className="bg-white pl-3 pr-4 w-full rounded-xl outline-none py-3 focus:ring-2 focus:ring-indigo-400 text-base"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {emailError && (
                <p className="text-red-500 text-xs mt-1">{emailError}</p>
              )}
            </div>

            <div className="mb-4">
              <label htmlFor="password" className="sr-only">
                Password
              </label>
              <div className="flex items-center bg-white rounded-xl px-3 py-3 shadow-sm focus-within:ring-2 focus-within:ring-indigo-400">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  className="bg-white pl-2 w-full rounded-xl outline-none text-base"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={handleTogglePasswordVisibility}
                  className="ml-2 px-2 py-1 text-sm text-gray-600 hover:text-indigo-700 font-medium whitespace-nowrap flex-shrink-0"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              {passwordError && (
                <p className="text-red-500 text-xs mt-1">{passwordError}</p>
              )}
            </div>

            <button
              type="button"
              className="block w-full text-right text-indigo-700 hover:text-indigo-900 mt-2 text-sm font-medium transition duration-200 ease-in-out"
            >
              Forgot Password?
            </button>
            <button
              type="submit"
              className="bg-[#050f4b] text-white w-full py-3 mt-8 rounded-xl shadow-lg hover:bg-[#071a6e] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75 transition duration-300 ease-in-out font-bold text-lg"
            >
              Login
            </button>
            <div className="flex justify-center py-4 text-gray-700 text-sm">
              © 2025 Website Coba-coba
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

import React, { useState, useContext } from "react";
import { GeneralContext } from "../context/GeneralContext";
import { useNavigate, Link } from "react-router-dom";

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const {
    username,
    email,
    password,
    setUsername,
    setEmail,
    setPassword,
    usertype,
    setUsertype,
    SignUp,
  } = useContext(GeneralContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!username || !email || !password || !usertype) {
      setError("All fields are required!");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters long!");
      return;
    }

    const result = await SignUp();
    if (result.success) {
      alert("✅ Signup successful! Please login.");
      navigate("/home");
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="relative flex justify-center items-center min-h-screen bg-gradient-to-br from-purple-500 via-indigo-600 to-blue-700 overflow-hidden pt-24">

      {/* Background glowing blobs */}
      <div className="absolute w-72 h-72 bg-yellow-400 rounded-full blur-3xl opacity-30 top-10 left-10"></div>
      <div className="absolute w-72 h-72 bg-pink-500 rounded-full blur-3xl opacity-30 bottom-10 right-10"></div>

      {/* Signup Card */}
      <div className="relative bg-white/10 backdrop-blur-xl p-10 rounded-2xl shadow-2xl w-[420px] border border-white/30 animate-fade-in">
        <h2 className="text-3xl font-extrabold text-center text-white mb-6 drop-shadow-lg">
          Create Account 
        </h2>

        {error && (
          <p className="text-red-400 text-sm font-semibold mb-4 text-center">
            {error}
          </p>
        )}

        <form className="space-y-5" onSubmit={handleSubmit}>
          {/* Name Input */}
          <input
            type="text"
            placeholder="Full Name"
            className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-200 border border-white/30 focus:outline-none focus:ring-2 focus:ring-pink-300 transition"
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          {/* Email Input */}
          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-200 border border-white/30 focus:outline-none focus:ring-2 focus:ring-pink-300 transition"
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {/* Password Input */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-200 border border-white/30 focus:outline-none focus:ring-2 focus:ring-pink-300 transition"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              className="absolute right-3 top-3 text-gray-200 hover:text-white"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "🙈" : "👁"}
            </button>
          </div>

          {/* User Type Dropdown */}
          <select
            className="w-full px-4 py-3 rounded-lg bg-white/20 text-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-pink-300 transition"
            onChange={(e) => setUsertype(e.target.value)}
            required
          >
            <option value="" className="text-gray-700">
              Select User Type
            </option>
            <option value="driver" className="text-gray-700">
              Driver
            </option>
            <option value="user" className="text-gray-700">
              User
            </option>
          </select>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-pink-400 to-purple-500 text-white font-bold rounded-lg shadow-lg hover:scale-105 hover:shadow-2xl transition-transform duration-300"
          >
            Sign Up
          </button>
        </form>

        <p className="text-center text-sm text-gray-200 mt-6">
          Already registered?{" "}
          <Link
            to="/login"
            className="text-yellow-300 font-semibold hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;

import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

import logo from "../assets/logo.png";

const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { login } = useContext(AuthContext);

  const navigate = useNavigate();

  // Handle Login
  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      // Fetch Users
      const response =
        await api.get("/users");

      const users = response.data;

      // Find User
      const foundUser = users.find(
        (user) =>
          user.email === email &&
          user.password === password
      );

      // Invalid Login
      if (!foundUser) {

        alert("Invalid Credentials");

        return;
      }

      // Blocked User
      if (
        foundUser.status === "Blocked"
      ) {

        alert(
          "Your account is blocked"
        );

        return;
      }

      // Login User
      login(foundUser);

      navigate("/");

    } catch (error) {

      console.log(error);
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-950 overflow-hidden">

      {/* LEFT SIDE */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-950 justify-center items-center p-12 relative overflow-hidden">

        {/* Glow Effects */}
        <div className="absolute w-72 h-72 bg-blue-500 opacity-20 blur-3xl rounded-full top-10 left-10"></div>

        <div className="absolute w-72 h-72 bg-indigo-500 opacity-20 blur-3xl rounded-full bottom-10 right-10"></div>

        {/* Floating Shapes */}
        <div className="absolute inset-0 opacity-20">

          <div className="absolute top-20 left-20 w-40 h-40 border border-white/20 rounded-full animate-pulse"></div>

          <div className="absolute bottom-32 right-24 w-56 h-56 border border-white/10 rounded-full animate-pulse"></div>

          <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>

        </div>

        {/* Content */}
        <div className="relative z-10 text-white max-w-lg">

          {/* Badge */}
          <div className="inline-block bg-white/10 backdrop-blur-md border border-white/20 px-5 py-2 rounded-full text-sm font-medium mb-6">

            Modern Education Platform

          </div>

          {/* Logo */}
          <div className="mb-10">

            <img
              src={logo}
              alt="Logo"
              className="w-180 object-contain drop-shadow-2xl"
            />

          </div>

          {/* Heading */}
          <h1 className="text-6xl font-extrabold leading-tight tracking-tight">

            VEDHA Student
            <br />

            Management
            <br />

            System

          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-lg text-slate-300 leading-8">

            Manage students, teachers,
            courses, analytics, and
            administration with a modern
            professional dashboard.

          </p>

          {/* Feature Cards */}
          <div className="grid grid-cols-2 gap-6 mt-12">

            {/* Students */}
            <div className="bg-white/10 backdrop-blur-xl border border-white/10 p-5 rounded-3xl hover:scale-105 hover:bg-white/15 transition-all duration-500 shadow-xl">

              <h3 className="font-bold text-xl">
                Students
              </h3>

              <p className="text-slate-300 mt-2 text-sm">
                Student records & profiles
              </p>

            </div>

            {/* Teachers */}
            <div className="bg-white/10 backdrop-blur-xl border border-white/10 p-5 rounded-3xl hover:scale-105 hover:bg-white/15 transition-all duration-500 shadow-xl">

              <h3 className="font-bold text-xl">
                Teachers
              </h3>

              <p className="text-slate-300 mt-2 text-sm">
                Role-based secure access
              </p>

            </div>

            {/* Courses */}
            <div className="bg-white/10 backdrop-blur-xl border border-white/10 p-5 rounded-3xl hover:scale-105 hover:bg-white/15 transition-all duration-500 shadow-xl">

              <h3 className="font-bold text-xl">
                Courses
              </h3>

              <p className="text-slate-300 mt-2 text-sm">
                Dynamic course management
              </p>

            </div>

            {/* Analytics */}
            <div className="bg-white/10 backdrop-blur-xl border border-white/10 p-5 rounded-3xl hover:scale-105 hover:bg-white/15 transition-all duration-500 shadow-xl">

              <h3 className="font-bold text-xl">
                Analytics
              </h3>

              <p className="text-slate-300 mt-2 text-sm">
                Smart dashboard insights
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="flex-1 flex justify-center items-center p-6">

        {/* Login Card */}
        <div className="w-full max-w-md bg-white/90 backdrop-blur-2xl border border-white/30 shadow-[0_20px_80px_rgba(0,0,0,0.35)] rounded-[2rem] p-10">

          {/* Mobile Logo */}
          <div className="flex justify-center mb-6 lg:hidden">

            <img
              src={logo}
              alt="Logo"
              className="w-36"
            />

          </div>

          {/* Heading */}
          <div className="text-center mb-10">

            <h1 className="text-5xl font-extrabold tracking-tight text-slate-800">

              Welcome Back 👋

            </h1>

            <p className="text-slate-500 mt-4">

              Login to continue to VEDHA

            </p>

            <p className="text-sm text-slate-400 mt-2">

              Secure access for admins and teachers

            </p>

          </div>

          {/* Form */}
          <form
            onSubmit={handleLogin}
            className="space-y-6"
          >

            {/* Email */}
            <div>

              <label className="block mb-2 font-semibold text-slate-700">

                Email

              </label>

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border border-slate-300/70 p-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 shadow-sm hover:shadow-md"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                required
              />

            </div>

            {/* Password */}
            <div>

              <label className="block mb-2 font-semibold text-slate-700">

                Password

              </label>

              <input
                type="password"
                placeholder="Enter your password"
                className="w-full border border-slate-300/70 p-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 shadow-sm hover:shadow-md"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                required
              />

            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 hover:scale-[1.02] shadow-lg hover:shadow-blue-500/30 text-white py-4 rounded-2xl text-lg font-semibold transition-all duration-300"
            >

              Login

            </button>

          </form>

          {/* Footer */}
          <div className="mt-8 text-center text-slate-500 text-sm">

            © 2026 VEDHA. All rights reserved.

          </div>

        </div>

      </div>

    </div>
  );
};

export default Login;
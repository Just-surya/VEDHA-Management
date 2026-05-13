import { useContext, useEffect, useState } from "react";

import { toast } from "react-toastify";

import { AuthContext } from "../context/AuthContext";

import api from "../services/api";

const Profile = () => {

  const { user, login } =
    useContext(AuthContext);

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  // Load User Data
  useEffect(() => {

    if (user) {

      setName(user.name || "");

      setEmail(user.email || "");

      setPassword(user.password || "");
    }

  }, [user]);

  // Update Profile
  const handleUpdateProfile = async (e) => {

    e.preventDefault();

    try {

      // Get users
      const response =
        await api.get("/users");

      const users = response.data;

      // Find current user
      const currentUser =
        users.find(
          (u) =>
            u.email === user.email
        );

      if (!currentUser) {

        toast.error("User not found");

        return;
      }

      // Updated Data
      const updatedUser = {
        ...currentUser,
        name,
        email,
        password,
      };

      // Update User
      await api.put(
        `/users/${currentUser.id}`,
        updatedUser
      );

      // Update Context
      login(updatedUser);

      toast.success(
        "Profile Updated"
      );

    } catch (error) {

      console.log(error);
    }
  };

  return (
    <div>

      {/* Heading */}
      <div className="mb-8">

        <h1 className="text-3xl md:text-4xl font-bold dark:text-white">
          My Profile
        </h1>

        <p className="text-gray-500 dark:text-gray-300 mt-2">
          Manage your account information
        </p>

      </div>

      {/* Profile Card */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow p-6 md:p-10 w-full max-w-3xl">

        {/* Avatar */}
        <div className="flex flex-col items-center mb-10">

          <div className="w-28 h-28 rounded-full bg-blue-600 flex items-center justify-center text-white text-4xl font-bold shadow-lg">

            {name
              ? name.charAt(0).toUpperCase()
              : "U"}

          </div>

          <h2 className="mt-4 text-2xl font-bold dark:text-white">

            {name || "User"}

          </h2>

          <p className="text-gray-500 dark:text-gray-300">

            {user?.role}

          </p>

        </div>

        {/* Form */}
        <form
          onSubmit={handleUpdateProfile}
          className="space-y-6"
        >

          {/* Name */}
          <div>

            <label className="block mb-2 font-semibold text-gray-700 dark:text-gray-200">

              Full Name

            </label>

            <input
              type="text"
              className="w-full border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white p-4 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-500/30 transition-all duration-300"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
            />

          </div>

          {/* Email */}
          <div>

            <label className="block mb-2 font-semibold text-gray-700 dark:text-gray-200">

              Email Address

            </label>

            <input
              type="email"
              className="w-full border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white p-4 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-500/30 transition-all duration-300"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

          </div>

          {/* Password */}
          <div>

            <label className="block mb-2 font-semibold text-gray-700 dark:text-gray-200">

              Password

            </label>

            <input
              type="password"
              className="w-full border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white p-4 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-500/30 transition-all duration-300"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />

          </div>

          {/* Role */}
          <div>

            <label className="block mb-2 font-semibold text-gray-700 dark:text-gray-200">

              Role

            </label>

            <input
              type="text"
              className="w-full bg-gray-100 dark:bg-gray-700 dark:text-white p-4 rounded-xl cursor-not-allowed"
              value={user?.role}
              disabled
            />

          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 hover:scale-[1.02] text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300"
          >

            Update Profile

          </button>

        </form>

      </div>

    </div>
  );
};

export default Profile;
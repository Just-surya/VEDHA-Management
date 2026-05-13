import { useContext } from "react";

import { AuthContext } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";

const Navbar = () => {

  const { user } = useContext(AuthContext);

  const { darkMode, toggleTheme } =
    useContext(ThemeContext);

  return (
    <div className="bg-white dark:bg-gray-900 dark:text-white shadow px-4 md:px-6 py-4 flex justify-between items-center transition-all duration-300">

      {/* Left */}
      <div>

        <h1 className="text-lg md:text-2xl font-bold">
          VEDHA Student Management System
        </h1>

      </div>

      {/* Right */}
      <div className="flex items-center gap-3 md:gap-5">

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="bg-gray-200 dark:bg-gray-700 px-3 md:px-4 py-2 rounded text-sm md:text-base"
        >
          {darkMode
            ? "☀️"
            : "🌙"}
        </button>

        {/* User Info */}
        <div className="flex items-center gap-2 md:gap-3">

          {/* Avatar */}
          <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-sm md:text-base">

            {user?.email
              ?.charAt(0)
              .toUpperCase()}

          </div>

          {/* Details */}
          <div className="hidden sm:block">

            <h2 className="font-semibold text-sm md:text-base">
              {user?.email}
            </h2>

            <p className="text-xs md:text-sm text-gray-500 dark:text-gray-300">
              {user?.role}
            </p>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Navbar;
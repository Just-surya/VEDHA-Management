import {
  FaTachometerAlt,
  FaUserGraduate,
  FaChalkboardTeacher,
  FaBook,
  FaUser,
  FaSignOutAlt,
} from "react-icons/fa";

import {
  NavLink,
  useNavigate,
} from "react-router-dom";

import { useContext, useState } from "react";

import { AuthContext } from "../context/AuthContext";

const Sidebar = () => {

  const { user, logout } =
    useContext(AuthContext);

  const navigate = useNavigate();

  // Mobile Sidebar Toggle
  const [isOpen, setIsOpen] =
    useState(false);

  // Logout
  const handleLogout = () => {

    logout();

    navigate("/login");
  };

  // Active Link Style
  const navClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 font-medium ${
      isActive
        ? "bg-blue-600 text-white"
        : "text-gray-300 hover:bg-gray-700 hover:text-white"
    }`;

  return (
    <>

      {/* Mobile Menu Button */}
      <button
        onClick={() =>
          setIsOpen(!isOpen)
        }
        className="lg:hidden fixed top-4 left-4 z-50 bg-blue-600 text-white px-3 py-2 rounded-lg shadow"
      >
        ☰
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() =>
            setIsOpen(false)
          }
        ></div>
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 w-64 h-screen bg-gray-900 text-white flex flex-col z-50 transform transition-transform duration-300
        ${
          isOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }
        lg:translate-x-0`}
      >

        {/* Logo */}
        <div className="p-6 text-2xl font-bold border-b border-gray-700">

          VEDHA Admin

        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-3 p-4 flex-1">

          {/* Dashboard */}
          <NavLink
            to="/"
            className={navClass}
            onClick={() =>
              setIsOpen(false)
            }
          >
            <FaTachometerAlt />
            Dashboard
          </NavLink>

          {/* Students */}
          <NavLink
            to="/students"
            className={navClass}
            onClick={() =>
              setIsOpen(false)
            }
          >
            <FaUserGraduate />
            Students
          </NavLink>

          {/* Teachers */}
          {user?.role === "Admin" && (
            <NavLink
              to="/teachers"
              className={navClass}
              onClick={() =>
                setIsOpen(false)
              }
            >
              <FaChalkboardTeacher />
              Teachers
            </NavLink>
          )}

          {/* Courses */}
          <NavLink
            to="/courses"
            className={navClass}
            onClick={() =>
              setIsOpen(false)
            }
          >
            <FaBook />
            Courses
          </NavLink>

          {/* Profile */}
          <NavLink
            to="/profile"
            className={navClass}
            onClick={() =>
              setIsOpen(false)
            }
          >
            <FaUser />
            Profile
          </NavLink>

        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-gray-700">

          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-lg w-full text-gray-300 hover:bg-red-600 hover:text-white transition-all duration-300"
          >
            <FaSignOutAlt />
            Logout
          </button>

        </div>

      </div>

    </>
  );
};

export default Sidebar;
// Navbar.jsx
import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { userDataContext } from "../context/Usercontext";
import axios from "axios";
import { API_URL } from "../utils/env";

const Navbar = ({ user}) => {
  const {setUser} = useContext(userDataContext)
  const navigate = useNavigate();

  const handleLogout = async () => {
    // Clear auth token or session here if needed
    const logout = await axios.get(`${API_URL}/api/auth/logout`)
    setUser(null)
    //navigate("/"); // Navigate to login page
  };

  return (
    <nav className="bg-purple-700 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <div className="flex items-center space-x-6 ">
        {/* Show Dashboard link only if user is Admin */}
        {user.data.role === "admin" && (
          <a
            href="/dashboard"
            className="hover:text-purple-300 font-medium transition"
          >
            Dashboard
          </a>
        )}
      </div>
      <div className="flex items-center space-x-4">
        <div className="flex flex-col items-end">
          <div className="font-semibold text-xl">{user.data.fullName}</div>
          <div className="text-purple-200 text-base">{user.data.role}</div>
          
        </div>
        <button
          onClick={handleLogout}
          className="bg-white text-purple-700 px-3 py-1 rounded hover:bg-purple-100 font-medium transition"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

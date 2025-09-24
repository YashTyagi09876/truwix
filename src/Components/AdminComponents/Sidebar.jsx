import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaTimes, FaBars, FaSignOutAlt } from "react-icons/fa";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const sidebarRef = useRef(null);
  const logoutRef = useRef(null);
  const navigate = useNavigate()
  const toggleNav = () => setIsOpen(!isOpen);
  const closeNav = () => setIsOpen(false);

  const handleLogout = () => {
    // Perform logout actions here
    localStorage.removeItem("token");
    navigate("/");
  };

  // Close sidebar when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setIsOpen(false);
      }
      if (
        logoutRef.current &&
        !logoutRef.current.contains(event.target) &&
        event.target.id !== "logout-btn"
      ) {
        setShowLogoutConfirm(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      {/* Sidebar */}
      <div
        ref={sidebarRef}
        className={`fixed top-0 left-0 h-full w-64 bg-[#0e0811] text-white p-6 transform ${isOpen ? "translate-x-0" : "-translate-x-64"
          } transition-transform duration-300 ease-in-out z-[999] shadow-lg`}
      >
        {/* Close Button */}
        <button
          onClick={toggleNav}
          className="absolute top-4 right-4 text-white text-2xl"
        >
          <FaTimes />
        </button>

        {/* Navigation Links */}
        <nav className="mt-10 space-y-4">
          <Link
            to="/admin-dashboard"
            onClick={closeNav}
            className="block p-3 hover:bg-[#1e213d] rounded transition"
          >
            Dashboard
          </Link>
          <Link
            to="/admin-dashboard/statistics"
            onClick={closeNav}
            className="block p-3 hover:bg-[#1e213d] rounded transition"
          >
            Statistics
          </Link>
          <Link
            to="/admin-dashboard/business-advisor"
            onClick={closeNav}
            className="block p-3 hover:bg-[#1e213d] rounded transition"
          >
            Business Advisor
          </Link>
          <Link
            to="/admin-dashboard/lead-crm"
            onClick={closeNav}
            className="block p-3 hover:bg-[#1e213d] rounded transition"
          >
            Lead CRM
          </Link>
          <Link
            to="/admin-dashboard/projects"
            onClick={closeNav}
            className="block p-3 hover:bg-[#1e213d] rounded transition"
          >
            Project Management
          </Link>
 
          <Link
            to="/admin-dashboard/Attendence"
            onClick={closeNav}
            className="block p-3 hover:bg-[#1e213d] rounded transition"
          >
           Attendence
          </Link>
          
          <Link
            to="/admin-dashboard/Leave"
            onClick={closeNav}
            className="block p-3 hover:bg-[#1e213d] rounded transition"
          >
           Leave
          </Link>
          {/* Logout Button */}
          <button
            id="logout-btn"
            onClick={() => setShowLogoutConfirm(true)}
            className="w-full text-left p-3 hover:bg-[#1e213d] rounded transition flex items-center gap-2"
          >
            <FaSignOutAlt className="text-red-400" />
            <span className="text-red-400">Logout</span>
          </button>
        </nav>

      </div>

      {/* Toggle Button */}
      <button
        className="fixed top-28 left-2 z-[500] text-3xl bg-[#010916] text-white p-3 rounded-full shadow-lg border border-white hover:bg-[#1e213d] transition duration-200"
        onClick={toggleNav}
      >
        <FaBars />
      </button>
      {/* Logout Confirmation Popup */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[1000]">
          <div
            ref={logoutRef}
            className="bg-[#0e0811] p-6 rounded-lg border border-[#1e213d] w-80"
          >
            <h3 className="text-xl font-semibold mb-4 text-white">Confirm Logout</h3>
            <p className="text-gray-300 mb-6">
              Are you sure you want to log out of your account?
            </p>
            <div className="flex justify-end gap-4">
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="px-4 py-2 hover:bg-[#1e213d] text-white rounded transition"
              >
                Cancel
              </button>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-600/20 hover:bg-red-700/30 text-red-400 rounded transition flex items-center gap-2"
              >
                <FaSignOutAlt />
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;
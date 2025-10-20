import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaTachometerAlt,
  FaUser,
  FaCog,
  FaQuestionCircle,
  FaSignOutAlt,
} from "react-icons/fa";

function Sidebar() {
  const location = useLocation();

  return (
    <div className="sidebar d-flex flex-column justify-content-between">
      {/* Top Section - Profile and Navigation */}
      <div>
        <div className="profile-section text-center mt-3">
          <img
            src="https://imgs.search.brave.com/Tv1Uti8iC7oLtiTQ6kyPCllTy_I0NDplRHwBjxo1AUM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9ob3Rw/b3QuYWkvaW1hZ2Vz/L3NpdGUvYWkvcGhv/dG9zaG9vdC9hdmF0/YXIvc3R5bGVfZ2Fs/bGVyeS8yNC5qcGc"
            alt="Manager Avatar"
            className="profile-img mb-2"
          />
          <h5 className="profile-name">Jane Smith</h5>
          <p className="role text-muted">Reporting Manager</p>
        </div>

        <nav className="nav flex-column mt-4">
          <Link
            to="/"
            className={`nav-link ${
              location.pathname === "/" ? "active" : ""
            }`}
          >
            <FaTachometerAlt className="me-2" />
            Dashboard
          </Link>

          <Link
            to="/profile"
            className={`nav-link ${
              location.pathname === "/profile" ? "active" : ""
            }`}
          >
            <FaUser className="me-2" />
            Profile
          </Link>

          <Link
            to="/settings"
            className={`nav-link ${
              location.pathname === "/settings" ? "active" : ""
            }`}
          >
            <FaCog className="me-2" />
            Settings
          </Link>

          <Link
            to="/help"
            className={`nav-link ${
              location.pathname === "/help" ? "active" : ""
            }`}
          >
            <FaQuestionCircle className="me-2" />
            Help
          </Link>
        </nav>
      </div>

      {/* Bottom Section - Logout Button */}
      <div className="logout-section mb-4 text-center">
        <button className="btn btn-outline-primary w-75">
          <FaSignOutAlt className="me-2" />
          Logout
        </button>
      </div>
    </div>
  );
}

export default Sidebar;

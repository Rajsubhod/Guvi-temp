import React from "react";
import { Link, NavLink } from "react-router";

import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="content">
        <Link to="/" className="logo">
          <img src="https://www.guvi.in/assets/CPYoUJqK-hcl-guvi.webp" alt="LearnHub Logo" />
        </Link>
        {/* <div className="links">
           <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "active link" : "link"
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/courses"
            className={({ isActive }) =>
              isActive ? "active link" : "link"
            }
          >
            Courses
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }: { isActive: boolean }) =>
              isActive ? "active link" : "link"
            }
          >
            About
          </NavLink>
        </div> */}
        <div className="auth-buttons">
          <Link to="/login" className="login-button">
            Login
          </Link>
          <Link to="/signup" className="signup-button">
            Sign Up
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

import React from "react";
import { Link, NavLink } from "react-router";

import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="content">
        <Link to="/" className="logo">
          LearnHub
        </Link>
        <div className="links">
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
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

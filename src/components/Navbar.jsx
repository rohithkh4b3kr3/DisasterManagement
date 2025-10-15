// src/components/Navbar.jsx
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-green-900 text-white px-6 py-4 shadow-lg">
      <div className="flex justify-between items-center">
        {/* Logo / Title */}
        <h1 className="text-lg md:text-xl font-semibold tracking-wide">
          DISASTER MANAGEMENT
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                `hover:text-yellow-300 transition ${
                  isActive ? "text-yellow-300 font-semibold" : ""
                }`
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `hover:text-yellow-300 transition ${
                  isActive ? "text-yellow-300 font-semibold" : ""
                }`
              }
            >
              Admin Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/Ngo"
              className={({ isActive }) =>
                `hover:text-yellow-300 transition ${
                  isActive ? "text-yellow-300 font-semibold" : ""
                }`
              }
            >
              NGO / TRAINING CENTRE LOGIN
            </NavLink>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-green-800 transition"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden mt-4 bg-green-800 rounded-lg p-4 space-y-3">
          <NavLink
            to="/"
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) =>
              `block py-2 px-3 rounded-md hover:bg-green-700 ${
                isActive ? "bg-green-700 text-yellow-300 font-semibold" : ""
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/admin"
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) =>
              `block py-2 px-3 rounded-md hover:bg-green-700 ${
                isActive ? "bg-green-700 text-yellow-300 font-semibold" : ""
              }`
            }
          >
            Admin Dashboard
          </NavLink>

          <NavLink
            to="/Ngo"
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) =>
              `block py-2 px-3 rounded-md hover:bg-green-700 ${
                isActive ? "bg-green-700 text-yellow-300 font-semibold" : ""
              }`
            }
          >
            NGO / TRAINING CENTRE LOGIN
          </NavLink>
        </div>
      )}
    </nav>
  );
}

export default Navbar;

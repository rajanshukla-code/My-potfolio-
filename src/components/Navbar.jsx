import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import { MdDarkMode, MdLightMode } from "react-icons/md";

const Navbar = ({ darkMode, setDarkMode }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;

    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, [setDarkMode]);

  const handleLinkClick = () => setMenuOpen(false);

  // 👇 reusable active class function
  const linkClass = ({ isActive }) =>
    isActive
      ? "text-blue-500 font-semibold"
      : "hover:text-blue-400 transition";

  return (
    <nav className="flex justify-between items-center px-5 h-14 border-b bg-white text-black dark:bg-[#0d2025] dark:text-white transition-all duration-300">
      
      <span className="font-bold">R | Rajan Shukla</span>

      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-6">
        <li>
          <NavLink to="/" onClick={handleLinkClick} className={linkClass}>
            Home
          </NavLink>
        </li>

        <li>
          <NavLink to="/skills" onClick={handleLinkClick} className={linkClass}>
            Skills
          </NavLink>
        </li>

        <li>
          <NavLink to="/projects" onClick={handleLinkClick} className={linkClass}>
            Projects
          </NavLink>
        </li>

        <li>
          <NavLink to="/about" onClick={handleLinkClick} className={linkClass}>
            About
          </NavLink>
        </li>

        <li>
          <NavLink to="/contact" onClick={handleLinkClick} className={linkClass}>
            Contact
          </NavLink>
        </li>
      </ul>

      {/* Icons */}
      <div className="flex items-center gap-4">
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? <MdLightMode size={24} /> : <MdDarkMode size={24} />}
        </button>

        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <ul className="absolute top-14 left-0 w-full bg-white text-black dark:bg-[#0d2025] dark:text-white flex flex-col gap-4 p-5 md:hidden shadow-lg">
          
          <li>
            <NavLink to="/" onClick={handleLinkClick} className={linkClass}>
              Home
            </NavLink>
          </li>

          <li>
            <NavLink to="/skills" onClick={handleLinkClick} className={linkClass}>
              Skills
            </NavLink>
          </li>

          <li>
            <NavLink to="/projects" onClick={handleLinkClick} className={linkClass}>
              Projects
            </NavLink>
          </li>

          <li>
            <NavLink to="/about" onClick={handleLinkClick} className={linkClass}>
              About
            </NavLink>
          </li>

          <li>
            <NavLink to="/contact" onClick={handleLinkClick} className={linkClass}>
              Contact
            </NavLink>
          </li>

        </ul>
      )}
    </nav>
  );
};

export default Navbar;
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Skills", path: "/skills" },
  { name: "Projects", path: "/projects" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => setMenuOpen(false);

  const linkClass = ({ isActive }) =>
    isActive
      ? "text-blue-500 font-semibold"
      : "hover:text-blue-400 transition";

  return (
    <nav className="sticky top-0 z-[9999] flex justify-between items-center px-5 h-16 border-b bg-[#081b29] text-white">
      <span className="font-bold">R | Rajan Shukla</span>

      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-6">
        {navLinks.map((link) => (
          <li key={link.path}>
            <NavLink
              to={link.path}
              onClick={handleLinkClick}
              className={linkClass}
            >
              {link.name}
            </NavLink>
          </li>
        ))}
      </ul>

      {/* Right Side */}
      <div className="flex items-center gap-4">
        <span className="hidden sm:block text-cyan-400 font-medium">
          6387542687
        </span>

        <button
          type="button"
          className="md:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
<ul
  className="fixed top-16 left-0 right-0 z-[9999] bg-[#081b29] text-white flex flex-col gap-4 p-5 md:hidden shadow-lg"
>
  {navLinks.map((link) => (
    <li key={link.path}>
      <NavLink
        to={link.path}
        onClick={handleLinkClick}
        className={linkClass}
      >
        {link.name}
      </NavLink>
    </li>
  ))}
</ul>
      )}
    </nav>
  );
};

export default Navbar;
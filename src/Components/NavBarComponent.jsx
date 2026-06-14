import React, { useState } from "react";
import Button from "./ButtonComponent";

export default function NavBarComponent() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200 px-4 md:px-8 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">

        {/* Logo */}
        <div className="relative">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            Blackroth
          </h1>

          <span className="absolute top-0 -right-3 w-3 h-3 bg-black rounded-full"></span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          <li><a href="#" className="hover:text-black">Home</a></li>
          <li><a href="#" className="hover:text-black">Services</a></li>
          <li><a href="#" className="hover:text-black">About</a></li>
          <li><a href="#" className="hover:text-black">Contact</a></li>
        </ul>

        {/* Desktop Login */}
        <div className="hidden md:block">
          <Button text="Login" />
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? (
            /* Close Icon */
           <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-7 h-7"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6 18L18 6M6 6l12 12"
      />
    </svg>
          ) : (
            /* Hamburger Icon */
            <img
              src="https://www.svgrepo.com/show/506800/burger-menu.svg"
              alt="Open Menu"
              className="w-7 h-7"
            />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden mt-4 border-t border-gray-200">
          <ul className="flex flex-col items-center gap-5 py-6 text-gray-700 font-medium">
            <li>
              <a href="#" onClick={() => setMenuOpen(false)}>
                Home
              </a>
            </li>

            <li>
              <a href="#" onClick={() => setMenuOpen(false)}>
                Services
              </a>
            </li>

            <li>
              <a href="#" onClick={() => setMenuOpen(false)}>
                About
              </a>
            </li>

            <li>
              <a href="#" onClick={() => setMenuOpen(false)}>
                Contact
              </a>
            </li>

            <li>
              <Button text="Login" />
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
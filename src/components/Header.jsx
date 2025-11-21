import { Menu } from "lucide-react";
import React, { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="flex rounded-lg shadow-md py-4 px-4 sm:px-10 bg-white min-h-[50px] w-full tracking-wide top-0 left-0 sticky z-50">
      <div className="flex items-center justify-between w-full">

        {/* Logo */}
        <Link to="/" className="max-sm:hidden">
          <img
            src="https://www.shutterstock.com/image-vector/crud-create-read-update-delete-600nw-2491186247.jpg"
            alt="logo"
            className="w-15"
          />
        </Link>

        <Link to="/" className="sm:hidden">
          <img
            src="https://www.shutterstock.com/image-vector/crud-create-read-update-delete-600nw-2491186247.jpg"
            alt="logo"
            className="w-9"
          />
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex gap-x-6">
          <li>
            <Link
              to="/"
              className="hover:text-blue-700 text-blue-700 font-medium text-[15px]"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/dashboard"
              className="hover:text-blue-700 text-slate-900 font-medium text-[15px]"
            >
              Dashboard
            </Link>
          </li>
          <li>
            <Link
              to="/create"
              className="hover:text-blue-700 text-slate-900 font-medium text-[15px]"
            >
              Create
            </Link>
          </li>
        </ul>

        {/* Buttons */}
        <div className="flex w-100">
                <input
                  type="text"
                  placeholder="Search here..."
                  className="flex-1 bg-white p-3 text-black rounded-l-lg outline-none border-blue-500 border"
                />
                <button className="bg-blue-600 text-white font-medium px-6 rounded-r-lg hover:bg-blue-700">
                  Search
                </button>
              </div>

        {/* Mobile menu button */}
        <button
          className="lg:hidden"
          onClick={() => setMenuOpen(true)}
        >
          <div className="">
            <Menu />
          </div>
        </button>

        {/* Mobile Menu Overlay */}
        {menuOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-40 z-40"
            onClick={() => setMenuOpen(false)}
          ></div>
        )}

        {/* Mobile Menu */}
        <div
          className={`fixed top-0 left-0 h-full w-64 bg-white z-50 shadow-lg p-6 transform transition-transform duration-300
          ${menuOpen ? "translate-x-0" : "-translate-x-full"}
        `}
        >
          {/* Close Button */}
          <button
            className="absolute top-4 right-4"
            onClick={() => setMenuOpen(false)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              viewBox="0 0 320.591 320.591"
            >
              <path d="M30.391 318.583c-11.774-11.844-11.774-30.973 0-42.817L266.643 10.665c12.246-11.459 31.462-10.822 42.921 1.424 10.362 11.074 10.966 28.095 1.414 39.875L51.647 311.295a30.366 30.366 0 0 1-21.256 7.288z"/>
              <path d="M287.9 318.583a30.37 30.37 0 0 1-21.257-8.806L8.83 51.963C-2.078 39.225-.595 20.055 12.143 9.146c11.369-9.736 28.136-9.736 39.504 0l259.331 257.813c12.243 11.462 12.876 30.679 1.414 42.922-.456.487-.927.958-1.414 1.414a30.368 30.368 0 0 1-23.078 7.288z"/>
            </svg>
          </button>

          {/* Mobile Menu Items */}
          <ul className="space-y-4 mt-10">
            <li>
              <Link
                to="/"
                className="block font-medium text-blue-700"
                onClick={() => setMenuOpen(false)}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/team"
                className="block font-medium text-slate-900"
                onClick={() => setMenuOpen(false)}
              >
                Team
              </Link>
            </li>
            <li>
              <Link
                to="/features"
                className="block font-medium text-slate-900"
                onClick={() => setMenuOpen(false)}
              >
                Features
              </Link>
            </li>

            <div className="pt-6 flex flex-col gap-3">
              <button className="px-4 py-2 text-sm rounded-full border border-gray-400 hover:bg-gray-50">
                Login
              </button>
              <button className="px-4 py-2 text-sm rounded-full text-white bg-blue-600 hover:bg-blue-700">
                Sign Up
              </button>
            </div>
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Header;

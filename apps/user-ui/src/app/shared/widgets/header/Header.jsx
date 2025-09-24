'use client';
import React from 'react';
import { FaShoppingCart, FaUserCircle, FaBars } from 'react-icons/fa';
import HeaderBottom from './HeaderBottom';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Shop', href: '/shop' },
  { name: 'Deals', href: '/deals' },
  { name: 'Contact', href: '/contact' },
];



const Header = () => {
  const [menuOpen, setMenuOpen] = React.useState(false);

  return (
    <header className="bg-white shadow-md w-full sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <a href="/" className="text-2xl font-bold text-blue-600 tracking-tight">
              E-Shop
            </a>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map(link => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Search Bar */}
          <div className="hidden md:flex items-center mx-6 flex-1 max-w-xs">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full px-3 py-2 border rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="bg-blue-600 text-white px-4 py-2 rounded-r-md hover:bg-blue-700 transition-colors duration-200">
              Search
            </button>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <a href="/cart" className="relative">
              <FaShoppingCart className="text-2xl text-gray-700 hover:text-blue-600" />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1">2</span>
            </a>
            <a href="/account">
              <FaUserCircle className="text-2xl text-gray-700 hover:text-blue-600" />
            </a>
            {/* Mobile menu button */}
            <button
              className="md:hidden text-2xl text-gray-700 hover:text-blue-600 focus:outline-none"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Open menu"
            >
              <FaBars />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t shadow-lg">
          <nav className="flex flex-col p-4 space-y-2">
            {navLinks.map(link => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-700 hover:text-blue-600 font-medium py-2 px-2 rounded transition-colors duration-200"
                onClick={() => setMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <div className="flex items-center mt-2">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full px-3 py-2 border rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button className="bg-blue-600 text-white px-4 py-2 rounded-r-md hover:bg-blue-700 transition-colors duration-200">
                Search
              </button>
            </div>
          </nav>
        </div>
      )}
      <HeaderBottom />
    </header>
  );
};

export default Header;

"use client"

import React, { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import Image from 'next/image';

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAboutDropdownOpen, setIsAboutDropdownOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleAboutDropdown = () => {
    setIsAboutDropdownOpen(!isAboutDropdownOpen);
  };

  const navItems = [
    { label: "Social Media", href: "#" },
    { label: "Web Design", href: "#" },
    { label: "SEO", href: "#" },
    { label: "E-commerce", href: "#" },
    { label: "Talent", href: "#" },
    { label: "Case Studies", href: "#" },
    { label: "About", href: "#", hasDropdown: true },
  ];

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-black to-gray-900 text-white py-4 px-4 sm:px-6 shadow-lg shadow-yellow-500/10">
      {/* Main Header Content */}
      <div className="flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center animate-fade-in">
          <Image
            src="/logo.png"
            alt="Buraq Logo"
            width={80}
            height={80}
            className="sm:w-32 sm:h-32 w-24 h-24 object-contain hover:drop-shadow-[0_0_8px_rgba(234,179,8,0.5)] transition-all duration-300"
            priority
          />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-4 lg:space-x-6 text-sm font-medium">
          {navItems.map((item, index) => (
            <div key={index} className="relative">
              <a
                href={item.href}
                className="relative group text-gray-300 hover:text-yellow-400 transition duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={item.hasDropdown ? toggleAboutDropdown : undefined}
              >
                {item.label} {item.hasDropdown && <span className="ml-1">▾</span>}
                <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
              {/* Dropdown for About */}
              {item.hasDropdown && isAboutDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 bg-gray-800 rounded-md shadow-lg shadow-yellow-500/20 py-2 w-40 animate-fade-in">
                  <a href="#" className="block px-4 py-2 text-sm text-gray-300 hover:text-yellow-400 hover:bg-gray-700 transition duration-300">
                    Our Story
                  </a>
                  <a href="#" className="block px-4 py-2 text-sm text-gray-300 hover:text-yellow-400 hover:bg-gray-700 transition duration-300">
                    Our Team
                  </a>
                  <a href="#" className="block px-4 py-2 text-sm text-gray-300 hover:text-yellow-400 hover:bg-gray-700 transition duration-300">
                    Mission & Vision
                  </a>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button onClick={toggleMobileMenu} className="text-yellow-400 focus:outline-none">
            {isMobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <nav className="md:hidden mt-4 bg-gray-800 rounded-md shadow-lg shadow-yellow-500/20 animate-fade-in-up">
          {navItems.map((item, index) => (
            <div key={index} className="relative">
              <a
                href={item.href}
                className="block px-4 py-3 text-gray-300 hover:text-yellow-400 hover:bg-gray-700 transition duration-300"
                onClick={item.hasDropdown ? toggleAboutDropdown : undefined}
              >
                {item.label} {item.hasDropdown && <span className="ml-1">▾</span>}
              </a>
              {/* Dropdown for About in Mobile */}
              {item.hasDropdown && isAboutDropdownOpen && (
                <div className="bg-gray-700 rounded-md shadow-inner py-2">
                  <a href="#" className="block px-6 py-2 text-sm text-gray-300 hover:text-yellow-400 hover:bg-gray-600 transition duration-300">
                    Our Story
                  </a>
                  <a href="#" className="block px-6 py-2 text-sm text-gray-300 hover:text-yellow-400 hover:bg-gray-600 transition duration-300">
                    Our Team
                  </a>
                  <a href="#" className="block px-6 py-2 text-sm text-gray-300 hover:text-yellow-400 hover:bg-gray-600 transition duration-300">
                    Mission & Vision
                  </a>
                </div>
              )}
            </div>
          ))}
        </nav>
      )}

      {/* Custom Animation Styles */}
      <style jsx>{`
        .animate-fade-in {
          animation: fadeIn 1s ease-in-out;
        }

        .animate-fade-in-up {
          animation: fadeInUp 1s ease-in-out;
        }

        @keyframes fadeIn {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }

        @keyframes fadeInUp {
          0% {
            opacity: 0;
            transform: translateY(10px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </header>
  );
};

export default Header;
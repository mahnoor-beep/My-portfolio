"use client";

import Image from "next/image";
import { useState } from "react";
import { useTheme } from "../contexts/ThemeContext";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes gradient {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        @keyframes shimmer {
          0% {
            transform: translateX(-100%) skewX(-12deg);
          }
          100% {
            transform: translateX(200%) skewX(-12deg);
          }
        }
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          33% {
            transform: translateY(-10px) translateX(5px);
          }
          66% {
            transform: translateY(5px) translateX(-5px);
          }
        }
        @keyframes floatReverse {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          33% {
            transform: translateY(10px) translateX(-5px);
          }
          66% {
            transform: translateY(-5px) translateX(5px);
          }
        }
        .animate-gradient {
          animation: gradient 8s ease infinite;
          background-size: 200% 200%;
        }
        .animate-shimmer {
          animation: shimmer 3s ease infinite;
        }
        .animate-float {
          animation: float 6s ease infinite;
        }
        .animate-float-reverse {
          animation: floatReverse 8s ease infinite;
        }
      `}} />
      <header className="relative">
        <nav className={`fixed left-0 right-0 px-5 lg:px-10 py-4 flex items-center justify-between z-30 backdrop-blur-xl shadow-lg transition-colors duration-300 ${
          isDark 
            ? 'bg-gray-900/95 border-b border-gray-800/50' 
            : 'bg-white/95 border-b border-gray-200/50'
        }`}>
        <a href="#top" onClick={closeMenu}>
          <Image
            src="/assets/logo.png"
            alt="Logo"
            width={112}
            height={40}
            className="w-28 cursor-pointer hover:opacity-80 transition-opacity"
          />
        </a>

        {/* Wrapper around the menu with animated visual effect */}
        <div className="relative">
          {/* Enhanced Animated gradient background effect */}
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
                       w-40 h-16 md:w-56 md:h-20 lg:w-80 lg:h-24
                       z-0 pointer-events-none hidden md:block overflow-hidden rounded-full"
            aria-hidden="true"
          >
            {/* Main animated gradient blob - Purple theme */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/30 via-purple-500/20 to-purple-700/30 opacity-40 animate-pulse"></div>
            
            {/* Animated gradient mesh with purple colors */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 via-gray-700/20 to-purple-600/20 animate-gradient rounded-full blur-2xl"></div>
            
            {/* Enhanced shimmer effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-400/20 to-transparent animate-shimmer transform -skew-x-12"></div>
            
            {/* Animated orbs with purple colors */}
            <div className="absolute top-0 left-1/4 w-3 h-3 bg-purple-500 rounded-full animate-float opacity-60 blur-sm"></div>
            <div className="absolute bottom-0 right-1/4 w-3 h-3 bg-purple-400 rounded-full animate-float-reverse opacity-60 blur-sm"></div>
            <div className="absolute top-1/2 left-0 w-2 h-2 bg-purple-600 rounded-full animate-float opacity-50 blur-sm animation-delay-2000"></div>
            <div className="absolute bottom-1/2 right-0 w-2.5 h-2.5 bg-purple-500 rounded-full animate-float-reverse opacity-50 blur-sm animation-delay-4000"></div>
          </div>

          {/* Desktop Menu (keep it above the effect) - Dark theme */}
          <ul className={`relative z-10 hidden md:flex items-center gap-6 lg:gap-10 rounded-full px-12 py-3 shadow-lg backdrop-blur-md transition-all duration-300 ${
            isDark 
              ? 'bg-gray-800/80 border border-gray-700/50 hover:bg-gray-800/90 hover:border-purple-600/50' 
              : 'bg-white/80 border border-gray-200/50 hover:bg-white/90 hover:border-purple-600/50'
          }`}>
            <li>
              <a href="#top" className={`font-medium transition-colors duration-200 relative group ${
                isDark ? 'text-gray-300 hover:text-purple-400' : 'text-gray-700 hover:text-purple-600'
              }`}>
                Home
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-purple-400 group-hover:w-full transition-all duration-300"></span>
              </a>
            </li>
            <li>
              <a href="#about" className={`font-medium transition-colors duration-200 relative group ${
                isDark ? 'text-gray-300 hover:text-purple-400' : 'text-gray-700 hover:text-purple-600'
              }`}>
                About me
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-purple-400 group-hover:w-full transition-all duration-300"></span>
              </a>
            </li>
            <li>
              <a href="#service" className={`font-medium transition-colors duration-200 relative group ${
                isDark ? 'text-gray-300 hover:text-purple-400' : 'text-gray-700 hover:text-purple-600'
              }`}>
                Service
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-purple-400 group-hover:w-full transition-all duration-300"></span>
              </a>
            </li>
            <li>
              <a href="#work" className={`font-medium transition-colors duration-200 relative group ${
                isDark ? 'text-gray-300 hover:text-purple-400' : 'text-gray-700 hover:text-purple-600'
              }`}>
                My work
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-purple-400 group-hover:w-full transition-all duration-300"></span>
              </a>
            </li>
            <li>
              <a href="#contact" className={`font-medium transition-colors duration-200 relative group ${
                isDark ? 'text-gray-300 hover:text-purple-400' : 'text-gray-700 hover:text-purple-600'
              }`}>
                Contact us
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-purple-400 group-hover:w-full transition-all duration-300"></span>
              </a>
            </li>
          </ul>
        </div>

        {/* Right side: Theme Toggle, Contact Button (Desktop) and Mobile Controls */}
        <div className="flex items-center gap-3">
          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 ${
              isDark 
                ? 'bg-gray-800 hover:bg-gray-700 border border-gray-700' 
                : 'bg-gray-100 hover:bg-gray-200 border border-gray-300'
            }`}
            aria-label="Toggle theme"
          >
            {isDark ? (
              // Sun icon for light mode
              <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              // Moon icon for dark mode
              <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>

          {/* Desktop Contact Button - Purple gradient */}
          <a href="#contact" className="hidden md:flex items-center gap-3 px-10 py-2.5 rounded-full ml-4 bg-gradient-to-r from-purple-600 to-purple-700 text-white font-semibold hover:shadow-xl hover:shadow-purple-500/50 hover:scale-105 transition-all duration-300">
            Contact
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>

          {/* Mobile: Contact Button and Hamburger stacked */}
          <div className="md:hidden flex flex-col items-end gap-2">
            {/* Hamburger Menu Button (Mobile) */}
            <button
              onClick={toggleMenu}
              className="flex flex-col gap-1.5 p-2 z-40"
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              <span
                className={`w-6 h-0.5 transition-all duration-300 ${
                  isDark ? 'bg-gray-300' : 'bg-gray-700'
                } ${isMenuOpen ? "rotate-45 translate-y-2" : ""}`}
              />
              <span
                className={`w-6 h-0.5 transition-all duration-300 ${
                  isDark ? 'bg-gray-300' : 'bg-gray-700'
                } ${isMenuOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`w-6 h-0.5 transition-all duration-300 ${
                  isDark ? 'bg-gray-300' : 'bg-gray-700'
                } ${isMenuOpen ? "-rotate-45 -translate-y-2" : ""}`}
              />
            </button>
            
            {/* Mobile Contact Button - Purple gradient */}
            <a 
              href="#contact" 
              className="flex items-center gap-2 px-6 py-2 rounded-full bg-gradient-to-r from-purple-600 to-purple-700 text-white text-sm font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300"
            >
              Contact
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-30 md:hidden"
            onClick={closeMenu}
          />
        )}

        {/* Mobile Menu */}
        <div
          className={`fixed top-0 right-0 h-full w-64 shadow-xl z-40 md:hidden transform transition-transform duration-300 ease-in-out ${
            isDark 
              ? 'bg-gray-900 border-l border-gray-800' 
              : 'bg-white border-l border-gray-200'
          } ${isMenuOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="flex flex-col h-full pt-20 px-6">
            <ul className="flex flex-col gap-6">
              <li>
                <a
                  href="#top"
                  onClick={closeMenu}
                  className={`hover:text-purple-400 text-lg font-medium transition-colors ${
                    isDark ? 'text-gray-300' : 'text-gray-700 hover:text-purple-600'
                  }`}
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={closeMenu}
                  className={`hover:text-purple-400 text-lg font-medium transition-colors ${
                    isDark ? 'text-gray-300' : 'text-gray-700 hover:text-purple-600'
                  }`}
                >
                  About me
                </a>
              </li>
              <li>
                <a
                  href="#service"
                  onClick={closeMenu}
                  className={`hover:text-purple-400 text-lg font-medium transition-colors ${
                    isDark ? 'text-gray-300' : 'text-gray-700 hover:text-purple-600'
                  }`}
                >
                  Service
                </a>
              </li>
              <li>
                <a
                  href="#work"
                  onClick={closeMenu}
                  className={`hover:text-purple-400 text-lg font-medium transition-colors ${
                    isDark ? 'text-gray-300' : 'text-gray-700 hover:text-purple-600'
                  }`}
                >
                  My work
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={closeMenu}
                  className={`hover:text-purple-400 text-lg font-medium transition-colors ${
                    isDark ? 'text-gray-300' : 'text-gray-700 hover:text-purple-600'
                  }`}
                >
                  Contact us
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
    </>
  );
};

export default Navbar;
import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Sun, Moon, Building2 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { darkMode, toggleDarkMode } = useTheme();

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Properties', path: '/properties' },
    { name: 'Services', path: '/services' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  const activeStyle = ({ isActive }) =>
    isActive
      ? "text-amber-600 dark:text-amber-500 font-semibold border-b-2 border-amber-600 dark:border-amber-500 pb-1 text-sm transition-all duration-300"
      : "text-slate-600 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-500 pb-1 text-sm font-medium transition-all duration-300";

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200/50 bg-white/85 backdrop-blur-md transition-colors duration-300 dark:border-slate-800/50 dark:bg-slate-900/85">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <Building2 className="h-8 w-8 text-amber-600 dark:text-amber-500 transition-transform duration-300 group-hover:scale-110" />
            <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
              Luxe<span className="text-amber-600 dark:text-amber-500">Estate</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLink key={link.name} to={link.path} className={activeStyle}>
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Dark Mode Toggle & Mobile Menu Button */}
          <div className="flex items-center space-x-4">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleDarkMode}
              className="rounded-full p-2.5 text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-all duration-300 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700 md:hidden transition-all duration-300 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="md:hidden animate-fade-in border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pt-2 pb-6 transition-all duration-300 shadow-lg">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "text-amber-600 dark:text-amber-500 font-semibold text-base py-2 border-l-4 border-amber-600 dark:border-amber-500 pl-3 bg-amber-50/50 dark:bg-amber-950/20"
                    : "text-slate-600 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-500 text-base py-2 pl-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-r-md transition-all duration-200"
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

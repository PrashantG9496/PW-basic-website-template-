
import React from 'react';
import { APP_NAME } from '../constants';

interface NavbarProps {
  toggleTheme: () => void;
  isDarkMode: boolean;
  onOpenSearch: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ toggleTheme, isDarkMode, onOpenSearch }) => {
  return (
    <nav className="sticky top-0 z-50 w-full bg-white dark:bg-dark-card border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-primary-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary-500/30">
              P
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-primary-800 dark:from-primary-400 dark:to-primary-200">
              {APP_NAME}
            </span>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <button 
              onClick={onOpenSearch}
              className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Search"
            >
              <i className="fa-solid fa-magnifying-glass text-lg"></i>
            </button>
            
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Toggle Theme"
            >
              {isDarkMode ? (
                <i className="fa-solid fa-sun text-yellow-400 text-lg"></i>
              ) : (
                <i className="fa-solid fa-moon text-primary-800 text-lg"></i>
              )}
            </button>

            <div className="hidden md:block h-8 w-8 rounded-full bg-gradient-to-tr from-purple-500 to-primary-500 p-[2px]">
               <div className="h-full w-full rounded-full bg-white dark:bg-dark-card overflow-hidden">
                 <img src="https://picsum.photos/id/64/100/100" alt="Profile" className="h-full w-full object-cover" />
               </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

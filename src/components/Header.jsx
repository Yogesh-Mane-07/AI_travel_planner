// src/components/Header.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="fixed top-0 w-full bg-white dark:bg-gray-800 shadow-sm p-4 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">AI Travel Planner</h1>
        <nav>
          <Link to="/" className="mx-2 hover:text-blue-500 transition-colors dark:text-gray-200">Home</Link>
          <Link to="/plan" className="mx-2 hover:text-blue-500 transition-colors dark:text-gray-200">Plan</Link>
          <Link to="/about" className="mx-2 hover:text-blue-500 transition-colors dark:text-gray-200">About</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
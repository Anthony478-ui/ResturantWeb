import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "../contexts/CartContext";

const Navbar = () => {
  const { getCartItemsCount } = useCart();
  const location = useLocation();
  const cartItemsCount = getCartItemsCount();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary-600 rounded-full"></div>
            <span className="text-xl font-bold text-gray-800">
              Campus Bites
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-8">
            <Link
              to="/"
              className={`${
                isActive("/")
                  ? "text-primary-600 border-b-2 border-primary-600"
                  : "text-gray-600 hover:text-primary-600"
              } transition-colors duration-200 font-medium`}
            >
              Home
            </Link>
            <Link
              to="/menu"
              className={`${
                isActive("/menu")
                  ? "text-primary-600 border-b-2 border-primary-600"
                  : "text-gray-600 hover:text-primary-600"
              } transition-colors duration-200 font-medium`}
            >
              Menu
            </Link>
          </div>

          {/* Cart & Actions */}
          <div className="flex items-center space-x-4">
            <Link
              to="/cart"
              className="relative p-2 text-gray-600 hover:text-primary-600 transition-colors duration-200"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5.5M7 13l2.5 5.5m0 0L17 21"
                />
              </svg>
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItemsCount}
                </span>
              )}
            </Link>

            <Link to="/menu" className="btn-primary text-sm">
              Order Now
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

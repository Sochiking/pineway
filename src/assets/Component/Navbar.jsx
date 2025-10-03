import React from "react";

import { FaUserCircle } from "react-icons/fa";
import { FiMenu } from "react-icons/fi";
import { MdClose } from "react-icons/md";


const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 flex justify-between items-center px-16 py-4 bg-white shadow-sm z-50">
      <div className="flex items-center gap-2">
        <img
          src="https://i.ibb.co/pJsnTrR/pineway-logo.png"
          alt="pineway logo"
          className="w-6 h-6"
        />
        <span className="text-lg font-semibold text-gray-900">pineway</span>
      </div>
      <button className="border border-gray-300 px-4 py-1.5 rounded-lg text-sm hover:bg-gray-50">
        Login
      </button>
    </nav>
  );
};

export default Navbar;
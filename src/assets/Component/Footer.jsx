import React from "react";
import { FaTiktok, FaTwitter, FaYoutube } from "react-icons/fa"; // Assuming you have react-icons installed

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 px-16 py-8 flex flex-col sm:flex-row justify-between items-center text-gray-600 text-sm">
      <div className="flex items-center gap-2 mb-4 sm:mb-0">
        <img
          src="https://i.ibb.co/pJsnTrR/pineway-logo.png" // Use your actual logo path
          alt="pineway logo"
          className="w-5 h-5"
        />
        <span className="text-base font-semibold text-gray-900">pineway</span>
        <span className="ml-4 text-gray-500">Built by creators, for creators.</span>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-4">
        <span className="mb-2 sm:mb-0">Follow our journey</span>
        <div className="flex gap-4 text-gray-500 text-lg">
          <a href="#" aria-label="TikTok">
            <FaTiktok className="hover:text-gray-700" />
          </a>
          <a href="#" aria-label="Twitter">
            <FaTwitter className="hover:text-gray-700" />
          </a>
          <a href="#" aria-label="YouTube">
            <FaYoutube className="hover:text-gray-700" />
          </a>
        </div>
        <span className="ml-4 text-gray-500">© 2023 Pineway Labs, Inc</span>
      </div>
    </footer>
  );
};

export default Footer;
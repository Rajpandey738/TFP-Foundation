import React from "react";
import { NavLink } from "react-router-dom";
import { FaFacebook } from "react-icons/fa";
import { GrInstagram } from "react-icons/gr";
import { AiFillTwitterCircle } from "react-icons/ai";
import logo from "../assets/logo.webp";

const Footer = () => {
  return (
    <div className="bg-[#ffffff]">
      <div className="px-4 sm:px-7 md:px-10 pt-10 pb-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Navlinks  */}
        <div className="flex flex-col gap-3">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "text-sm text-blue-700 font-semibold transition-colors duration-200"
                : "text-sm text-gray-600 font-medium hover:text-blue-700 transition-colors duration-200"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive
                ? "text-sm text-blue-700 font-semibold transition-colors duration-200"
                : "text-sm text-gray-600 font-medium hover:text-blue-700 transition-colors duration-200"
            }
          >
            About
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive
                ? "text-sm text-blue-700 font-semibold transition-colors duration-200"
                : "text-sm text-gray-600 font-medium hover:text-blue-700 transition-colors duration-200"
            }
          >
            Contact
          </NavLink>
        </div>
        <div>
          <h3 className="font-semibold text-lg mb-2 text-blue-700">
            Get In Touch
          </h3>
          <p className="text-sm text-gray-600 mb-2">
            Email: info@tfpfoundation.org
          </p>
          <p className="text-sm text-gray-600 mb-2">Phone: +91 98765 43210</p>
        </div>
        <div>
          <a className="flex items-center gap-2" href="/">
            {" "}
            <img src={logo} alt="" className="h-9 w-auto" />{" "}
            <span className="text-xl mono-font font-bold text-blue-700">
              Foundation
            </span>
          </a>
          <div className="flex gap-4 mt-5 pl-4">
            <a href="#" className="text-blue-700 text-2xl">
              <FaFacebook />
            </a>
            <a href="#" className="text-blue-700 text-2xl">
              <GrInstagram />
            </a>
            <a href="#" className="text-blue-700 text-2xl">
              <AiFillTwitterCircle />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-400 py-6 text-center text-sm text-gray-500">
        &copy; {new Date().getFullYear()} TFP Foundation. All rights reserved.
      </div>
    </div>
  );
};

export default Footer;

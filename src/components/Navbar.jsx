import { useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/logo.webp";
import Button from "./Button";
import { useNavigate } from "react-router-dom";
import { CiMenuBurger } from "react-icons/ci";
import { RxCross2 } from "react-icons/rx";

const Navbar = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  return (
    <header className="bg-white shadow-sm">
      <div className="mx-auto px-4 sm:px-7 md:px-10">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex item-center">
            <a className="flex items-center gap-1" href="/">
              {" "}
              <img src={logo} alt="" className="h-8 w-auto" />{" "}
              <span className="text-[18px] mono-font font-bold text-blue-700">
                Foundation
              </span>
            </a>
          </div>

          {/* NavLinks */}
          <nav className="hidden md:flex md:gap-6 md:flex-1 md:justify-center text-">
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
              to="/course"
              className={({ isActive }) =>
                isActive
                  ? "text-sm text-blue-700 font-semibold transition-colors duration-200"
                  : "text-sm text-gray-600 font-medium hover:text-blue-700 transition-colors duration-200"
              }
            >
              Courses
            </NavLink>
            <NavLink
              to="/ourprograms"
              className={({ isActive }) =>
                isActive
                  ? "text-sm text-blue-700 font-semibold transition-colors duration-200"
                  : "text-sm text-gray-600 font-medium hover:text-blue-700 transition-colors duration-200"
              }
            >
              Our Programs
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive
                  ? "text-sm text-blue-700 font-semibold transition-colors duration-200"
                  : "text-sm text-gray-600 font-medium hover:text-blue-700 transition-colors duration-200"
              }
            >
              About Us
            </NavLink>
          </nav>

          {/* Right Button  */}
          <div className="hidden md:flex md:items-center md:gap-3.5">
            <Button
              btnname="Join Us"
              btnstyle="btn1"
              onClick={() => {
                navigate("/join");
                scrollTo(0, 0);
              }}
            />
          </div>
          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setOpen(!open)}
              className="text-gray-600 hover:text-gray-800 focus:outline-none focus:text-gray-800"
            >
              {open ? (
                <RxCross2 className="font-extrabold text-2xl" />
              ) : (
                <CiMenuBurger className="font-extrabold text-2xl" />
              )}
            </button>
          </div>
        </div>
        <div
          id="mobile-menu"
          className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ${
            open ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="px-4 pt-2 pb-4 space-y-2 flex flex-col">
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
              to="/course"
              className={({ isActive }) =>
                isActive
                  ? "text-sm text-blue-700 font-semibold transition-colors duration-200"
                  : "text-sm text-gray-600 font-medium hover:text-blue-700 transition-colors duration-200"
              }
            >
              Courses
            </NavLink>
            <NavLink
              to="/ourprograms"
              className={({ isActive }) =>
                isActive
                  ? "text-sm text-blue-700 font-semibold transition-colors duration-200"
                  : "text-sm text-gray-600 font-medium hover:text-blue-700 transition-colors duration-200"
              }
            >
              Our Programs
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive
                  ? "text-sm text-blue-700 font-semibold transition-colors duration-200"
                  : "text-sm text-gray-600 font-medium hover:text-blue-700 transition-colors duration-200"
              }
            >
              About Us
            </NavLink>

            <div className="pt-2 border-t border-gray-100">
              <Button
                btnname="Join Us"
                btnstyle="btn1"
                onClick={() => {
                  navigate("/join");
                  scrollTo(0, 0);
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

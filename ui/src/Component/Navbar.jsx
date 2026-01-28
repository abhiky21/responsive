import React from "react";
import facebook from "../assets/facebook-icon.png";
import ytube from "../assets/youtube-icon.png";
import twitter from "../assets/twitter-icon.png";
import logo from "../assets/logo-png.png";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <div>
      <div className="border-2 border-red-700"></div>
      <div className="flex flex-row items-end justify-between px-2 sm:mx-6 md:mx-10">
        <div className="relative top-[-10px] md:top-[-20px] ">
          <img
            className="max-w-20 sm:max-w-30 md:max-w-40"
            src={logo}
            alt="Jeevandhara Charitable"
          />
        </div>
        <div className="flex flex-col relative top-[-8px] sm:top-[-20px] md:top-[-60px]">
          <div className="sm:flex hidden sm:flex-row gap-2 border-b border-gray-300 pb-1 ">
            <p className="text-[8px] sm:text-[10px] md:text-sm text-gray-700">
              Call us on +91 44 28414949 or mail us to email123@gmail.com |{" "}
            </p>
            <img
              className="max-w-4 md:max-w-6 max-h-4 md:max-h-6 cursor-pointer"
              src={facebook}
              alt=""
            />
            <img
              className="max-w-4 md:max-w-6 max-h-4 md:max-h-6 cursor-pointer"
              src={ytube}
              alt=""
            />
            <img
              className="max-w-4 md:max-w-6 max-h-4 md:max-h-6 cursor-pointer"
              src={twitter}
              alt=""
            />
          </div>
          <div className="flex gap-4 sm:gap-6 md:gap-10 py-1">
            <NavLink
              className={({ isActive }) =>
                `${isActive ? "text-red-600" : "text-black"} font-bold text-[6px] sm:text-[10px] md:text-lg`
              }
              to="/"
            >
              Home
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                `${isActive ? "text-red-600" : "text-black"} font-bold text-[6px] sm:text-[10px] md:text-lg`
              }
              to="/photo"
            >
              Photo Gallery
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                `${isActive ? "text-red-600" : "text-black"} font-bold text-[6px] sm:text-[10px] md:text-lg`
              }
              to="/about"
            >
              About Us
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                `${isActive ? "text-red-600" : "text-black"} font-bold text-[6px] sm:text-[10px] md:text-lg`
              }
              to="/joinus"
            >
              Join Us
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                `${isActive ? "text-red-600" : "text-black"} font-bold text-[6px] sm:text-[10px] md:text-lg`
              }
              to="/contact"
            >
              Contact Us
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
}

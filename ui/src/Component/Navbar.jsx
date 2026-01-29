import React from "react";
import facebook from "../assets/facebook-icon.png";
import ytube from "../assets/youtube-icon.png";
import twitter from "../assets/twitter-icon.png";
import logo from "../assets/jeewanDhara.png";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <div>
      <div className="border-2 border-red-700"></div>
      <div className="flex flex-row items-end justify-between px-2 ">
        <div className="relative top [20px] md:top-[0px] ">
          <img
            className="max-w-40 sm:max-w-50 md:max-w-60 p-2"
            src={logo}
            alt="Jeevandhara Charitable"
          />
        </div>
        <div className="flex flex-col relative top-[-10px] sm:top-[-10px] md:top-[-10px]">
          <div className="sm:flex hidden sm:flex-row gap-2 border-b border-gray-300 pb-1 ">
            <p className="text-[7px] sm:text-[9px] md:text-sm text-gray-700">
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
                `${isActive ? "text-red-600" : "text-black"} font-bold text-[8px] sm:text-[10px] md:text-sm lg:text-lg`
              }
              to="/"
            >
              Home
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                `${isActive ? "text-red-600" : "text-black"} font-bold text-[8px] sm:text-[10px] md:text-sm lg:text-lg`
              }
              to="/photo"
            >
              Photo Gallery
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                `${isActive ? "text-red-600" : "text-black"} font-bold text-[8px] sm:text-[10px] md:text-sm lg:text-lg`
              }
              to="/about"
            >
              About Us
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                `${isActive ? "text-red-600" : "text-black"} font-bold text-[8px] sm:text-[10px] md:text-sm lg:text-lg`
              }
              to="/joinus"
            >
              Join Us
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                `${isActive ? "text-red-600" : "text-black"} font-bold text-[8px] sm:text-[10px] md:text-sm lg:text-lg`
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

import React from "react";
import logo from "../assets/logo-png.png";
import { Link } from "react-router-dom";
import facebook from "../assets/facebook-icon.png";
import ytube from "../assets/youtube-icon.png";
import twitter from "../assets/twitter-icon.png";

function Footer() {
  return (
    <div>
      <div className="border-2 border-red-700"></div>
      <div className="flex flex-col md:flex-row md:justify-between">
        <div className="flex flex-row">
          <img
            className="max-w-20 max-h-20  md:max-w-30 md:max-h-30"
            src={logo}
            alt="Jeevandhara Charitable"
          />
          <div className="flex flex-col">
            {/* <div className="flex flex-row  gap-2 py-1 text-[10px] md:text-sm">
              <Link className="font-semibold" to="/">
                Home |
              </Link>
              <Link className="font-semibold" to="/photo">
                Photo Gallery |
              </Link>
              <Link className="font-semibold" to="/about">
                About Us |
              </Link>
              <Link className="font-semibold" to="/contact">
                Contact Us
              </Link>
            </div> */}
            <div className="flex flex-col">
              <p className="text-[10px] md:text-sm">
                Copyright © Lions Blood Bank & Research Foundation - 2014
              </p>
              <p className="text-[10px] md:text-sm">
                Designed By SMART Systems, India
              </p>
            </div>
          </div>
        </div>
        <div className="py-2 px-4">
          <p className="text-[10px] md:text-sm font-bold">
            Lions Blood Bank & Research Foundation <br />
            <span className="text-[8px] md:text-[11px]">
              #130, Marshalls Road, Egmore, Chennai - 600 008.
            </span>
          </p>
          <p className="text-[8px] md:text-sm">Tamilnadu, India</p>
          <div className="flex flex-row sm:hidden items-start gap-2 ">
            {/* Text */}
            <p className="text-[7px] sm:text-[9px] md:text-sm text-gray-700">
              Call us on +91 44 28414949 or{" "}
              <span className="block">mail us to email123@gmail.com | </span>
            </p>
            {/* Social Icon */}
            <div className="flex flex-row gap-1 relative top-[10px]">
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
          </div>
          <p className="text-[8px] md:text-sm text-red-600">
            Tel : +91 44 28414949 {"( 3 Lines )"}
          </p>
          <p className="text-[8px] md:text-sm text-red-600">
            E-Mail : info@lionsbloodbank.net
          </p>
        </div>
      </div>
    </div>
  );
}

export default Footer;

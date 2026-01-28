import React from "react";
import bgImage from '../assets/Don-1.jpg'

function JoinUs() {
  return (
    <div>
      <div className="flex my-6">
        <div
          className="h-[500px] w-[680px] bg-cover bg-cente hover:scale-105 transition-transform duration-1000"
          style={{ backgroundImage: `url(${bgImage})` }}
        >
          <div className="bg-red-800/80 text-white h-full text-center py-10">
            <h1 className="font-mediam py-2 text-5xl">Register as a Donor</h1>
            <p className=" py-2">Help people in case of emergency blood requirements</p>
            <button className="py-2 px-6 bg-red-700 rounded-md cursor-pointer hover:scale-110 transition-transform duration-1000">Register as Donor</button>
          </div>
        </div>
        <div>
          <div
            className="h-[500px] w-[680px] bg-cover bg-center hover:scale-105 transition-transform duration-1000"
            style={{ backgroundImage: `url(${bgImage})` }}
          >
            <div className="bg-red-800/80 text-white h-full text-center py-10">
              <h1 className="font-mediam py-2 text-5xl">Volunteer with us</h1>
              <p className=" py-2">Make an impact, join us and save lives!</p>
              <button className="py-2 px-6 bg-red-700 rounded-md cursor-pointer hover:scale-110 transition-transform duration-1000">Join Us</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default JoinUs;

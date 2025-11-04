import React from "react";
import { useNavigate } from "react-router-dom";
import Cards from "../components/Cards.jsx";
import { programs } from "../assets/data.js";
import Button from "../components/Button.jsx";
import Gallery from "../components/Gallery.jsx";

const OurPrograms = () => {
  const navigate = useNavigate();
  return (
    <div>
      <div className="relative h-[60vh] our-programs-banner flex flex-col items-center justify-center px-2">
        <div className="absolute inset-0 bg-[#0000009a]"></div>
        <div className="relative z-10 text-center">
          <h1 className="heading-1 mb-8 mono-font text-white text-center px-4">
            Education for All, Empowerment for Life.
          </h1>
          <button
            onClick={() => {
              navigate("/donate");
              scrollTo(0, 0);
            }}
            className="bg-white border border-white text-blue-700 text-[13px] font-bold px-7 py-2.5 rounded-[50px] cursor-pointer hover:bg-transparent hover:text-white transition-all duration-200"
          >
            Donate Now{" "}
          </button>
        </div>
      </div>
      <div className="flex flex-col items-center justify-center px-2 py-10">
        <h1 className="heading-1 text-black font-bold text-center">
          Our Programs
        </h1>
        <p className="text-sm text-center text-gray-600">
          Education for All, Empowerment for Life
        </p>
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 py-20 px-4 mx-auto">
          {programs.map((items) => (
            <Cards
              key={items.id}
              image={items.image}
              heading={items.heading}
              desc={items.desc}
            />
          ))}
        </div>
        <Button btnname="Join as Volunteer" btnstyle="btn1" />
      </div>
      <div className="w-full min-h-screen bg-gray-100 py-16 px-6">
        <h2 className="text-center heading-1 font-bold mb-10">
          Image <span className="text-indigo-600">Gallery</span>
        </h2>
        <Gallery />
      </div>
    </div>
  );
};

export default OurPrograms;

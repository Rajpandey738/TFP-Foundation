import React from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowRightLong } from "react-icons/fa6";
import CourseCard from "../components/CourseCard";
import { courses } from "../assets/data.js";
import companies from "../assets/companies_.webp";
import Button from "../components/Button.jsx";

const Home = () => {
  const navigate = useNavigate();
  return (
    <div>
      {/* ----------Hero Section---------- */}
      <div className="relative home-banner1 px-4 sm:px-7 md:px-10 py-14">
        {/* ----Left Side---- */}
        <div className="absolute inset-0 bg-[#000000c5]"></div>
        <div className="relative z-10 flex flex-col justify-start gap-4 mono-font w-full sm:w-[76%] md:w-[60%] px-0 sm:px-6 py-6">
          <p className="text-3xl sm:text-4xl md:text-5xl font-bold leading-snug text-white">
            "Together for a Brighter Tomorrow"
          </p>
          <p className="text-white text-base md:text-lg leading-relaxed">
            Become a Job Ready Professional With TFP Foundation.
          </p>
          <div className="flex gap-2 mt-4">
            <button
              onClick={() => {
                navigate("/donate");
                scrollTo(0, 0);
              }}
              className="bg-white border border-white text-blue-700 text-[13px] font-bold px-7 py-2.5 rounded-[50px] cursor-pointer hover:bg-transparent hover:text-white transition-all duration-200"
            >
              Donate Now{" "}
            </button>
            <button
              onClick={() => {
                navigate("/join");
                scrollTo(0, 0);
              }}
              className="flex items-center gap-2 mono-font text-white text-[13px] font-bold px-7 py-2.5 rounded-[50px] cursor-pointer hover:bg-transparent border border-transparent hover:border-white transition-all duration-200"
            >
              Join as Volunteer <FaArrowRightLong />
            </button>
          </div>
        </div>
      </div>

      {/* ------------Milestone------------ */}
      <div className="w-full px-4 sm:px-7 md:px-10 py-10">
        <div className="w-full lg:w-[75%] flex flex-wrap gap-4 m-auto">
          <div className="flex-1 flex flex-col text-center bg-white rounded-xl px-8 py-5">
            <h1 className="text-3xl font-bold text-blue-700">180k+</h1>
            <p className="text-xl">Student taught</p>
          </div>
          <div className="flex-1 flex flex-col text-center bg-white rounded-xl px-8 py-5">
            <h1 className="text-3xl font-bold text-blue-700">10+</h1>
            <p className="text-xl">Instructors</p>
          </div>
          <div className="flex-1 flex flex-col text-center bg-white rounded-xl px-8 py-5">
            <h1 className="text-3xl font-bold text-blue-700">18%</h1>
            <p className="text-xl">Satisfcation Rate</p>
          </div>
        </div>
      </div>

      {/* --------Our Courses Section-------- */}
      <div className="w-full px-5 sm:px-10 py-10">
        <h1 className="text-center text-4xl font-semibold text-blue-700 mb-10">
          Course Offered.
        </h1>
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {courses.slice(0, 3).map((item) => (
            <CourseCard
              key={item.id}
              title={item.title}
              price={item.price}
              image={item.image}
              language={item.language}
            />
          ))}
        </div>
      </div>

      {/* ------Our Achivement-------  */}
      <div className="relative py-4 md:py-6 lg:py-10 roboto-mono text-center px-5 home-banner2">
        <div className="absolute inset-0 bg-[#000000c5]"></div>
        <h2
          className="relative font-normal leading-snug mb-10 text-blue-700"
          style={{
            fontSize: "clamp(1.5rem, 3vw + 1rem, 3.5rem)",
          }}
        >
          Top <span className="text-white font-medium">Companies</span> our{" "}
          <br />
          students working with
        </h2>
        <div className="relative z-10 max-w-3xl mx-auto px-0 sm:px-10 md:px-15 lg:px-20 mb-10">
          <img src={companies} alt="" />
        </div>
        <div className="relative z-10">
          <Button
            btnname="Join as Volunteer"
            btnstyle="btn3"
            onClick={() => {
              navigate("/course");
              scrollTo(0, 0);
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default Home;

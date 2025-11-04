import React from "react";

const CourseCard = ({ title, price, image, language }) => {
  return (
    <div className="bg-white overflow-hidden rounded-lg flex flex-col gap-1 h-[330px]">
      <div className="overflow-hidden h-[250px]">
        <img
          src={image}
          alt={title}
          className="rounded-t-lg w-full h-full object-cover"
        />
      </div>
      <div className="flex flex-col h-full justify-between">
        <div className="px-4">
          <h2 className="text-xl font-medium mb-1">{title}</h2>
          <p>
            <span className="text-sm font-medium uppercase text-white bg-red-500 px-2 py-1 rounded-sm">
              {language}
            </span>
          </p>

          <div className="flex justify-start items-center gap-4 mt-2">
            <h3 className="text-xl font-medium text-red-700">Free</h3>
            <p className="text-sm text-gray-400 line-through">₹{price}</p>
          </div>
        </div>
        <div>
          <button className="w-full mt-3 bg-blue-700 text-white px-4 py-2 rounded-b-lg hover:bg-blue-800 transition-all duration-200">
            Enroll Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;

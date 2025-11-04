import React from "react";

const Cards = ({ image, heading, desc }) => {
  return (
    <div className="bg-white overflow-hidden rounded-lg flex flex-col gap-1">
      <div className="overflow-hidden h-[250px]">
        <img
          src={image}
          alt=""
          className="rounded-t-lg w-full h-full object-cover"
        />
      </div>
      <div className="p-4 text-center">
        <h1 className="text-lg text-black font-bold">{heading}</h1>
        <p className="text-sm text-gray-500 font-light">{desc}</p>
      </div>
    </div>
  );
};

export default Cards;

import React from "react";
import { galleryImg } from "../assets/data.js";

const Gallery = () => {
  return (
    // <-- ye line important hai

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
      {galleryImg.map((item) => (
        <div
          key={item.id}
          className="overflow-hidden rounded-2xl shadow-md group relative"
        >
          <img
            src={item.src}
            alt={item.alt || "Gallery image"}
            className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500"
          />
        </div>
      ))}
    </div>
  );
};

export default Gallery;

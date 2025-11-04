import React from "react";
import image1 from "../assets/ab-img1.png";
import image2 from "../assets/ab-img2.webp";

const AboutUs = () => {
  return (
    <div className="flex flex-col items-center justify-center px-2">
      <h1 className="w-[90%] heading-1 text-black font-normal text-center mt-10">
        <span className="text-blue-700 mono-font">"</span> Building a{" "}
        <span className="text-blue-700 roboto-mono">Brighter</span> Tomorrow
        Through Education and Equality.
        <span className="text-blue-700 mono-font">"</span>
      </h1>
      <div className="py-20">
        <div className="w-full md:w-[90%] flex flex-col md:flex-row justify-center items-center gap-10 pb-20 mx-auto">
          <img
            src={image1}
            alt=""
            className="h-[300px] md:h-[250px] lg:h-[300px] object-cover"
          />
          <div>
            <h1 className="text-3xl text-blue-700 font-bold mb-5">
              Who we are?
            </h1>
            <p className="text-gray-600 font-light">
              TFP Foundation is a non-profit organization dedicated to
              transforming lives through free education and skill training. We
              believe every student deserves equal access to learning
              opportunities, regardless of background. Along with empowering
              young minds, we strongly support women’s empowerment by helping
              women gain skills, confidence, and independence to build a better
              future for themselves and their communities.
            </p>
          </div>
        </div>
        <div className="w-full md:w-[90%] flex flex-col md:flex-row-reverse justify-center items-center gap-10 mx-auto">
          <img
            src={image2}
            alt=""
            className="h-[300px] md:h-[250px] lg:h-[300px] object-cover"
          />
          <div>
            <h1 className="text-3xl text-blue-700 font-bold mb-5">
              Our Vission...
            </h1>
            <p className="text-gray-600 font-light">
              TFP Foundation is a non-profit organization dedicated to
              transforming lives through free education and skill training. We
              believe every student deserves equal access to learning
              opportunities, regardless of background. Along with empowering
              young minds, we strongly support women’s empowerment by helping
              women gain skills, confidence, and independence to build a better
              future for themselves and their communities.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;

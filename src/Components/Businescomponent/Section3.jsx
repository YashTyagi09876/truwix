import React from "react";
import { Link } from "react-router-dom";

function Section3() {
  return (
    <div className="w-full px-6 md:px-10  ">
      {/* Top Section */}
      <div className="flex flex-col md:flex-row w-full  pb-10  items-center">
        {/* Left Content */}
        <div className="w-full md:w-[50%] flex flex-col  md:px-16 px-2">
          <h1 className="text-white font-bold text-2xl lg:text-4xl text-center md:text-start md:text-2xl xl:text-6xl xl:leading-16  md:py-6 py-3">
            Empowering <span className="text-[#E1BBFB]"> Businesses,</span>
            Driving Growth
          </h1>
        </div>

        {/* Right Content */}
        <div className="w-full md:w-[50%] flex  flex-col md:items-center md:px-10 px-2">
          <p className="text-gray-600 text-lg md:text-base text-[14px] lg:text-[20px] text-center md:text-left md:w-[80%] w-full  ">
            At Truwix, we believe in the power of collaboration, innovation, and
            expertise to drive transformative growth. Whether you’re a seasoned
            business advisor or a company seeking guidance.
          </p>
        </div>
      </div>

      <div className="flex gap-4 flex-col md:flex-row pb-8 justify-center items-center ">
        {/* Sign In Button */}
        <div className="w-full md:w-1/2 flex flex-col  lg:px-20 xl:px-28">
          <Link
            to="/business-advisor-signin"
            className=" text-white text-center px-6 py-2 lg:py-3 cursor-pointer rounded-md relative to bg-gradient-to-b from-[#141b38] to-[#060b21]"
          >
            <span className="absolute rounded-3xl"></span>
            Sign In as an Advisor
          </Link>
        </div>

        {/* Sign Up Button */}
        <div className="w-full md:w-1/2 flex flex-col py-4 lg:px-20 xl:px-28">
          <Link
            to="/business-advisor-signup"
            className="bg-gradient-to-b text-center from-[#141b38] lg:py-3 cursor-pointer to-[#060b21] text-white px-6 py-2 rounded-md"
          >
          
            Sign Up as an Advisor
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Section3;

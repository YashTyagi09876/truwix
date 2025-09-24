import React from 'react'
import Icon from "../../assets/Icon.png";
function Section1() {
  return (
    <div className="w-full px-4 md:px-10  py-2 ">
      {/* Top Section */}
      <div className="flex flex-col md:flex-row w-full  pb-10">
        {/* Left Content */}
        <div className="w-full md:w-1/2 flex flex-col  md:px-20">
          <button className=" text-[#E1BBFB] rounded-full flex items-center justify-center  border-1 border-[#303642] px-4 py-2 w-fit">
            <img src={Icon} alt="Vision Icon" className="h-5 w-5" />
            Vision & Mission
          </button>
          <div className='flex flex-col '>
            <h1 className="text-[#FFFFFF] font-bold text-2xl  md:text-4xl lg:text-6xl md:py-6 py-2 pt-4">
            Innovating for Growth, Empowering Success
            </h1>
          </div>
 
        </div>
 
        {/* Right Content */}
        <div className="w-full md:w-1/2 flex  items-center md:justify-end pt-6 md:px-10">
          <p className="text-[#6D6D6D] md:text-[16px] lg:text-[20px]  md:text-left md:w-[90%] w-full">
          At Truwix, we envision a world where businesses thrive through innovation and strategic excellence. Our mission is to empower brands with cutting-edge digital solutions, turning ideas into impactful realities. With a commitment to creativity, technology, and data-driven strategies, we help businesses achieve sustainable growth and lasting success.

          </p>
        </div>
      </div>
    </div>
  )
}
 
export default Section1
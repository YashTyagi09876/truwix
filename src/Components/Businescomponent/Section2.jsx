import React from 'react'
import Icon from "../../assets/whyicon.svg";
import WhyUs from '../../assets/why.png'
function Section2() {
  const content = [
    {
      title: "Strategy-Driven Creativity:",
      description: "We don’t just design—we strategize. Our team blends creativity with data-driven insights to create solutions that engage, inspire, and drive results. Every project is carefully crafted to reflect your brand’s vision and business goals.",
    },
    {
      title: " Innovation Meets Technology:",
      description: " Harnessing the latest technology, we build high-performing, future-ready solutions that enhance user experience and business growth. Our commitment to innovation ensures that your brand stays ahead in the ever-evolving digital landscape.",
    },
    {
      title:  "Seamless & Transparent Collaboration:",
      description: "Your vision is our priority. We believe in clear communication, real-time updates, and a collaborative approach to ensure success at every step. From concept to execution, we work closely with you to bring your ideas to life.",
    }
  ];
  return (
    <div className="flex flex-col md:px-16 py-8 ">
      {/* Top Section */}
      <div className="flex flex-col lg:flex-row w-full pb-10 px-5 gap-8">
        {/* Left Section - Image/Box */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <div className="w-full lg:w-[90%] h-[400px] md:h-[760px] mt-2 rounded-2xl bg-[#d6d8e3]">
                 <img src={ WhyUs} className='w-full h-full rounded-3xl'/>
          </div>
        </div>
 
        {/* Right Section - Content */}
        <div className="w-full lg:w-1/2 flex flex-col md:px-5">
          <button className="w-32 h-9 text-[#E1BBFB] rounded-full flex items-center justify-center gap-2 border-1 border-[#303642]">
            <img src={Icon} alt="Vision Icon" className="h-5 w-5" />
            Why Us
          </button>
 
          <h1 className="text-white text-2xl md:text-[51px] lg:text-6xl font-bold mt-4">
          Why Choose Truwix?
 
          </h1>
 
          {/* Culture Points */}
         
 
{content.map((item, index) => (
  <div key={index} className="pt-6 xl:pt-8">
    <span className="text-[20px] lg:text-base xl:text-[20px] text-[#E1BBFB]">{item.title}</span>
    <p className="text-[18px] lg:text-base xl:text-[18px] text-white mt-2 xl:mt-4">
      {item.description}
    </p>
    {index !== content.length - 1 && <hr className="border border-white mt-4" />}
  </div>
))}
 
        </div>
      </div>
    </div>
  )
}
 
export default Section2
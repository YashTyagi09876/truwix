import React, { useState } from "react";
import { FaChevronRight, FaAngleRight } from "react-icons/fa";
import image1 from "../../assets/digital1.jpg"; // Replace with actual images
import image2 from "../../assets/digital2.jpg"; // Replace with actual images

import { Link } from "react-router-dom";
function DigitalTransformation() {
    const [activeTab, setActiveTab] = useState("YouComm");

    // Define data for both tabs
    const tabData = {
        YouComm: {
           
            text: "Transforming Businesses",
            description:
                "Truwix specializes in digital transformation, AI solutions, and business intelligence, empowering companies to embrace smart technologies for growth and efficiency.With a strong focus on automation, data-driven decision-making, and cutting-edge technology, Truwix helps businesses streamline operations, enhance productivity, and stay ahead in a rapidly evolving digital landscape. Their expertise spans AI-powered analytics, process automation, and cloud-based solutions, ensuring seamless integration and scalability.",
            results: [
                { value: "67%", label: " Improved Data Accuracy" },
                { value: "5+", label: " Enterprises Successfully Integrated" },
            ],
            image: image1,
        },
        Adidas: {
          
            text: "Futuristic Digital Workspace",
            description:
                "This image showcases a high-tech, AI-powered workspace with a futuristic holographic interface. A sleek digital tablet projects 3D data visualizations, analytics, and smart automation tools, symbolizing the integration of AI, IoT, and cloud computing in modern business environments.Truwix specializes in advanced digital solutions, AI-driven analytics, and smart automation, helping businesses streamline operations and stay ahead in today’s fast-paced world.",
            results: [
                { value: "70%", label: "Increase in Operational Efficiency" },
                { value: "10+", label: "Enterprises Successfully Integrated" },
            ],
            image: image2,
        },
    };

    return (
        <div className="bg-gradient-to-b from-[#000000] to-[#080035]  w-full flex flex-col px-5 md:px-10 gap-10 lg:px-20 xl:px-32 font-saira bg-black min-h-screen py-10 md:py-16 font-saira">
            {/* Header Section */}

            <div className='w-full h-auto flex flex-col gap-14 md:flex-row md:justify-between'>
                <div className='w-full h-auto flex flex-col gap-6 md:w-1/2 lg:w-1/3'>
                    <h1 className='text-white text-4xl font-bold md:text-5xl xl:text-6xl'>Digital
                        <br />Transformation</h1>
                    <h3 className='text-white text-base md:text-xl '>Maximize Efficiency & Innovation with Future-Ready Technology
                    <br />
                        strengthening technology</h3>
                    <div className="w-full h-auto flex flex-col mt-8">
                      
                    </div>
                </div>
                <div className='w-full h-auto flex flex-col md:w-1/2 lg:w-2/4'>
                    <p className='text-[#cccccc] md:text-lg xl:text-[18px]'>In today's fast-evolving digital landscape, staying ahead means embracing transformation. Our cutting-edge digital solutions empower businesses to optimize operations, enhance agility, and drive innovation. Whether modernizing legacy systems or streamlining supply chains, we ensure seamless technology integration to build a resilient future.
                    </p>
                    <div className="w-full h-auto flex flex-wrap gap-2 lg:gap-5 mt-8 lg:mt-14">
                        <Link to={`/ui-ux/5`}  className="px-4 xl:w-1/3 py-4 lg:py-5 flex text-start justify-between items-center gap-10 bg-[#171717] text-white rounded-xl text-sm font-semibold md:hover:bg-[#1468fb] md:hover:border-[#1468fb] cursor-pointer transition-all duration-300 transform shadow-lg">
                            Supply Chain
                            Management
                            <FaAngleRight size={20} />
                        </Link>
                        <Link to={`/ui-ux/6`}  className="px-4 py-4 xl:w-1/3 lg:py-5 flex text-start justify-between items-center gap-10 bg-[#171717] text-white rounded-xl text-sm font-semibold md:hover:bg-[#1468fb] md:hover:border-[#1468fb] cursor-pointer transition-all duration-300 transform shadow-lg">
                            Legacy App
                            Modernization
                            <FaAngleRight size={20} />
                        </Link>

                    </div>
                </div>
            </div>


            {/* Toggleable Card */}
            <div className="flex flex-col md:flex-row-reverse items-center mt-6 text-white bg-[#1c1c1c] rounded-2xl overflow-hidden shadow-lg lg:w-[90%] w-full mx-auto">
                {/* Left Image */}
                <div className="w-full md:w-1/2">
                    <img
                        src={tabData[activeTab].image}
                        alt={activeTab}
                        className=" w-full h-auto object-cover"
                    />
                </div>

                {/* Right Content */}
                <div className="w-full md:w-1/2 px-6 py-6">
                    {/* <img src={tabData[activeTab].image1} alt="" /> */}
                    <h1 className='lg:text-3xl  md:text-xl text-white'>{tabData[activeTab].text}</h1>
                    <h1 className="text-white text-2xl font-bold py-2">{tabData[activeTab].tittle}</h1>
                    <p className="text-gray-200 mb-5 text-sm">{tabData[activeTab].description}</p>

                    {/* Results Section */}
                    <div className="mb-6" >
                        <p className="text-2xl font-bold">Results</p>
                        <div className="flex justify-between gap-2 pt-2">
                            {tabData[activeTab].results.map((result, index) => (
                                <div key={index} className=" flex flex-col">
                                    <p className="text-xl  font-bold ">{result.value}</p>
                                    <span className="text-gray-200 text-sm md:w-[90%]  w-full">{result.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <button className="mt-6 border-2 border-white text-white px-6 py-2 flex items-center gap-2 rounded-lg hover:bg-blue-500 hover:border-blue-500 transition">
                        View Success Story <FaChevronRight size={16} />
                    </button>
                </div>
            </div>

            <div className='w-full h-auto flex justify-center items-center'>
                <div className='bg-[#0d0d0d] py-2 px-7 flex gap-6 items-center rounded-xl shadow shadow-gray-800 md:py-3 md:px-14 md:gap-14'>
                    <button onClick={() => setActiveTab('YouComm')} className={`${activeTab === 'YouComm' ? 'text-white' : 'text-[#666666]'} text-base md:text-lg md:font-semibold cursor-pointer`}>Smart Transformation</button>
                    <button onClick={() => setActiveTab('Adidas')} className={`${activeTab === 'Adidas' ? 'text-white' : 'text-[#666666]'} text-base md:text-lg md:font-semibold cursor-pointer`}>Future-Ready Workspace
                    </button>
                </div>
            </div>
        </div>
    );
}

export default DigitalTransformation;
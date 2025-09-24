import React, { useState } from "react";
import { FaChevronRight, FaAngleRight } from "react-icons/fa";
import image1 from "../../assets/ai1.jpg"
import image2 from "../../assets/ai2.jpg";

import { Link } from "react-router-dom";
function AiMl() {
    const [activeTab, setActiveTab] = useState("VYRB");

    // Define data for both tabs
    const tabData = {
        VYRB: {
            
            description:
                "Revolutionizing the social media industry, Vyrb is a one-of-a-kind voice-assisted social media app optimized for sending and receiving voice messages using Bluetooth wearables.",
            results: [
                { value: "$1 Million+", label: "Funding Received" },
                { value: "50,000", label: "App Downloads" },
            ],
            image: image1,
        },
        Mudra: {
        
            description:
                "Revolutionizing the FinTech sector, we developed an Al-powered chatbot that gives users financial advice through the app.",
            results: [
                { value: "12+", label: "Countries Adopted the Solution" },
                { value: "#1", label: "Engagement Machine Hooking and Captivating the Users" },
            ],
            image: image2,
        },
    };

    return (
        <div className="w-full flex flex-col px-5 md:px-10 gap-10 lg:px-20 xl:px-32 bg-gradient-to-b from-[#000000] to-[#080035] min-h-screen py-10 md:py-16 font-sans">
            {/* Header Section */}

            <div className='w-full h-auto flex flex-col gap-14 md:flex-row md:justify-between'>
                <div className='w-full h-auto flex flex-col gap-6 md:w-1/2 '>
                    <h1 className='text-white text-3xl font-bold md:text-4xl xl:text-5xl'>Power Your Business with

                        <br />AI & Machine Learning</h1>
                    <h3 className='text-white text-base md:text-xl '> Smarter, Faster, and More Efficient Solutions


                    </h3>
                    {/* <div className="w-full h-auto flex flex-col mt-8">
                        <button className="mt-4 px-6 py-2.5 mr-auto border-2 flex justify-center items-center gap-2 border-white text-white rounded-xl text-sm sm:text-lg font-semibold md:hover:bg-[#1468fb] md:hover:border-[#1468fb] cursor-pointer transition-all duration-300 transform shadow-lg">
                            Supercharge Your Business with AI →

                            <FaAngleRight size={20} />
                        </button>
                    </div> */}
                </div>
                <div className='w-full h-auto flex flex-col md:w-1/2 lg:w-2/4'>
                    <p className='text-[#cccccc] md:text-lg xl:text-xl'>Take your business to the next level with Artificial Intelligence (AI) and Machine Learning (ML). At Truwix, we build intelligent systems that automate processes, improve decision-making, and enhance customer experiences. Whether it's AI-powered chatbots, predictive analytics, or automation tools, our solutions help you work smarter and stay ahead of the competition.
                    </p>
                    <div className="w-full h-auto flex flex-wrap gap-2 lg:gap-5 mt-8 lg:mt-14">
                    <Link to={`/ui-ux/19`} className="px-4 xl:w-1/3 py-4 lg:py-5 flex text-start justify-between items-center gap-10 bg-[#171717] text-white rounded-xl text-sm font-semibold md:hover:bg-[#1468fb] md:hover:border-[#1468fb] cursor-pointer transition-all duration-300 transform shadow-lg">
                            Generative Al
                            <FaAngleRight size={20} />
                        </Link>

                    </div>
                </div>
            </div>


            {/* Toggleable Card */}
            <div className="flex flex-col md:flex-row items-center mt-6 text-white bg-[#1c1c1c] rounded-2xl overflow-hidden shadow-lg lg:w-[90%] w-full mx-auto">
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
                    <img src={tabData[activeTab].image1} alt="" />
                    <h1 className="text-white text-2xl font-bold py-2">{tabData[activeTab].tittle}</h1>
                    <p className="text-gray-200 mb-5 text-sm">{tabData[activeTab].description}</p>

                    {/* Results Section */}
                    <div className="mb-6" >
                        <p className="text-2xl font-bold">Results</p>
                        <div className="flex  gap-20 pt-2">
                            {tabData[activeTab].results.map((result, index) => (
                                <div key={index} className=" flex flex-col">
                                    <p className="text-xl  font-bold ">{result.value}</p>

                                    <span className="text-gray-200 text-sm md:w-[95%]  w-full">{result.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <button className="mt-6 border-2 border-white text-white px-6 py-2 flex items-center gap-2 rounded-lg hover:bg-blue-500 hover:border-blue-500 transition">
                        View Success Story <FaChevronRight size={16} />
                    </button>
                </div>
            </div>

            {/* Toggle Buttons */}
            <div className='w-full h-auto flex justify-center items-center'>
                <div className='bg-[#0d0d0d] py-2 px-7 flex gap-6 items-center rounded-xl shadow shadow-gray-800 md:py-3 md:px-14 md:gap-14'>
                    <button onClick={() => setActiveTab('VYRB')} className={`${activeTab === 'VYRB' ? 'text-white' : 'text-[#666666]'} text-base md:text-lg md:font-semibold cursor-pointer`}>VYRB</button>
                    <button onClick={() => setActiveTab('Mudra')} className={`${activeTab === 'Mudra' ? 'text-white' : 'text-[#666666]'} text-base md:text-lg md:font-semibold cursor-pointer`}>Mudra</button>
                </div>
            </div>
        </div>
    );
}

export default AiMl;
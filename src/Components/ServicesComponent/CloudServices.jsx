import React, { useState } from 'react'
import { FaChevronRight, FaAngleRight } from "react-icons/fa";
import image1 from "../../assets/cloud1.jpg"; // Replace with actual images
import image2 from "../../assets/cloud2.jpg"; // Replace with actual images
import { Link } from 'react-router-dom';


function CloudServices() {
    const [activeTab, setActiveTab] = useState("YouComm");

    // Define data for both tabs
    const tabData = {
        YouComm: {
          
            text: "Cloud Computing & Digital Connectivity",
            description:
                "From cloud storage and data management to advanced cybersecurity and AI-driven optimizations, Truwix delivers tailored solutions that enhance productivity and resilience. Their commitment to reliability and innovation ensures that businesses can operate smoothly while staying ahead in the evolving digital landscape.",
            results: [
                { value: "75%", label: " Reduction in IT Infrastructure Costs" },
                { value: "99.9%", label: "Uptime with Cloud Reliability" },
            ],
            image: image1,
        },
        Adidas: {
        
            text: "Advanced Cloud Solutions & Digital Transformation",
            description:
                "With a focus on scalability, reliability, and cybersecurity, Truwix provides tailored cloud solutions that enhance business operations. Whether it’s cloud migration, data storage, or real-time analytics, their technology-driven approach ensures businesses stay agile and competitive in the digital landscape.",
            results: [
                { value: "70%", label: "Faster Data Processing & Transfers" },
                { value: "10+", label: "Enterprises Adopted the Solution" },
            ],
            image: image2,
        },
    };
    return (
        <div className='bg-gradient-to-b from-[#000000] to-[#080035]  w-full flex flex-col px-5 md:px-10 gap-10 xl:gap-36 lg:px-20 xl:px-32 bg-black min-h-screen py-10 md:py-16 font-saira'>
            <div className='w-full max-w-5xl h-auto border-2 bg-[#131313] border-[#1fb2ea] p-4 md:p-8 xl:p-12 xl:rounded-2xl mx-auto text-white rounded-xl text-center'>
                <p className="text-white text-lg sm:text-xl md:text-3xl">
                    Harness the 8+ years of full stack experience we have across{" "}
                    <span
                        style={{
                            background: "linear-gradient(90deg, #00E0FF, #007BFF)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            fontWeight: "bold",
                        }}
                    >
                        FinTech, eCommerce, Healthcare, Aviation
                    </span>
                    , and 20+ other industries to solve your complex business challenges.
                </p>
                <div className="w-full h-auto flex flex-col justify-center items-center mt-8">
                    <button className="mt-4 px-6 py-2.5 border-2 flex justify-center items-center gap-2 border-white text-white rounded-xl text-sm sm:text-lg font-semibold md:hover:bg-[#1468fb] md:hover:border-[#1468fb] cursor-pointer transition-all duration-300 transform shadow-lg">
                        Talk to Our Experts
                        <FaAngleRight size={20} />
                    </button>
                </div>
            </div>
            <div className='w-full h-auto flex flex-col gap-10'>
                <div className='w-full h-auto flex flex-col gap-14 md:flex-row md:justify-between'>
                    <div className='w-full h-auto flex flex-col gap-6 md:w-1/2 lg:w-1/3'>
                        <h1 className='text-white text-4xl font-bold md:text-5xl xl:text-6xl'>Elevate Your Business with Cloud Services
                        </h1>
                        <h3 className='text-white text-base md:text-xl'>Scalable, Secure & High-Performance Cloud Solutions
                        </h3>
                        {/* <div className="w-full h-auto flex flex-col mt-8">
                            <button className="mt-4 px-6 py-2.5 mr-auto border-2 flex justify-center items-center gap-2 border-white text-white rounded-xl text-sm sm:text-lg font-semibold md:hover:bg-[#1468fb] md:hover:border-[#1468fb] cursor-pointer transition-all duration-300 transform shadow-lg">
                                Get the Full Rundown
                                <FaAngleRight size={20} />
                            </button>
                        </div> */}
                    </div>
                    <div className='w-full h-auto flex flex-col md:w-1/2 lg:w-2/4'>
                        <p className='text-[#cccccc] md:text-lg xl:text-[18px]'>Unlock the full potential of cloud computing with Truwix’s advanced cloud solutions. Whether you're migrating to the cloud, optimizing your infrastructure, or implementing a hybrid model, we ensure seamless scalability, security, and efficiency. Our cloud services empower businesses to reduce costs, enhance performance, and stay ahead in a rapidly evolving digital world.
                        </p>
                        <div className="w-full h-auto flex flex-wrap gap-2 lg:gap-5 mt-8 lg:mt-14">
                            <Link to={`/ui-ux/12`} className="px-4 xl:w-1/3 lg:px-6 py-4 lg:py-5 flex text-start justify-between items-center gap-10 bg-[#171717] text-white rounded-xl text-sm font-semibold md:hover:bg-[#1468fb] md:hover:border-[#1468fb] cursor-pointer transition-all duration-300 transform shadow-lg">
                                Cloud Consulting
                                <FaAngleRight size={20} />
                            </Link>
                            <Link to={`/ui-ux/13`} className="px-4 py-4 xl:w-1/3 lg:px-6 lg:py-5 flex text-start justify-between items-center gap-10 bg-[#171717] text-white rounded-xl text-sm font-semibold md:hover:bg-[#1468fb] md:hover:border-[#1468fb] cursor-pointer transition-all duration-300 transform shadow-lg">
                                Cloud Managed
                                Services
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
                        <button onClick={() => setActiveTab('YouComm')} className={`${activeTab === 'YouComm' ? 'text-white' : 'text-[#666666]'} text-base md:text-lg md:font-semibold cursor-pointer`}>Cloud-Powered Efficiency</button>
                        <button onClick={() => setActiveTab('Adidas')} className={`${activeTab === 'Adidas' ? 'text-white' : 'text-[#666666]'} text-base md:text-lg md:font-semibold cursor-pointer`}>Cloud Evolution</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CloudServices
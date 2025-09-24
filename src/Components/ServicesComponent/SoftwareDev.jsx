import React, { useState } from "react";
import { FaChevronRight, FaAngleRight } from "react-icons/fa";
import image1 from "../../assets/software1.jpg"; // Replace with actual images
import image2 from "../../assets/software2.jpg"; // Replace with actual images
import { Link } from "react-router-dom";


function SoftwareDev() {
    const [activeTab, setActiveTab] = useState("IKEA");

    // Define data for both tabs
    const tabData = {
        IKEA: {
            
            text: "Innovative Software Development in Action",
            description:
                "This image perfectly represents Truwix’s expertise in software development. The fusion of real-time coding, futuristic UI elements, and AI-driven innovation highlights Truwix’s dedication to cutting-edge technology, cybersecurity, and automation.It captures the essence of modern IT solutions, showcasing how Truwix seamlessly integrates advanced tech to drive digital transformation. A great visual representation of innovation, efficiency, and the future of smart technology!",
            results: [
                { value: "40%", label: "Faster Software Deployment" },
                { value: "+15", label: "Companies Successfully Integrated" },
            ],
            image: image1,
        },
        ActiDrive: {
         
            text: "Modern Web & Software Development",
            description:
                "Truwix stands out as a leader in innovative software development and web technologies. This image perfectly captures the enthusiasm and expertise required in the field, making it a great representation of Truwix’s commitment to delivering top-tier digital solutions.With a strong focus on cutting-edge development, seamless user experiences, and scalable solutions, Truwix empowers businesses to thrive in the digital age. Their expertise spans AI-driven applications, cloud-based platforms, and secure web technologies, ensuring efficiency.",
            results: [
                { value: "50%", label: " Faster Development Cycl" },
                { value: "80%", label: "Increase in Code Efficiency" },
            ],
            image: image2,
        },
    };

    return (
        <div className="w-full flex flex-col px-5 md:px-10 gap-10 lg:px-20 xl:px-32 bg-gradient-to-b from-[#000000] to-[#080035] min-h-screen py-10 md:py-16 font-sans">
            {/* Header Section */}

            <div className='w-full h-auto flex flex-col gap-14 md:flex-row md:justify-between'>
                <div className='w-full h-auto flex flex-col gap-6 md:w-1/2 lg:w-1/3'>
                    <h1 className='text-white text-4xl font-bold md:text-5xl xl:text-6xl'>Smart & Scalable

                        <br />Software Solutions</h1>
                    <h3 className='text-white text-base md:text-xl '>Unlock Innovation & Efficiency with Custom Software Development


                    </h3>
                  
                </div>
                <div className='w-full h-auto flex flex-col md:w-1/2 lg:w-2/4'>
                    <p className='text-[#cccccc] md:text-lg xl:text-[18px]'>At Truwix, we engineer cutting-edge software solutions that address your unique challenges, streamline operations, and drive business success. Whether you need enterprise applications, custom CRMs, or next-gen technologies like IoT and AR/VR, we deliver scalable, high-performance solutions tailored to your needs
                        .</p>
                    <div className="w-full h-auto flex flex-wrap gap-2 lg:gap-5 mt-8 lg:mt-14">
                        <Link to={`/ui-ux/7`}  className="px-4 xl:w-1/3 py-4 lg:py-5 flex text-start justify-between items-center gap-10 bg-[#171717] text-white rounded-xl text-sm font-semibold md:hover:bg-[#1468fb] md:hover:border-[#1468fb] cursor-pointer transition-all duration-300 transform shadow-lg">
                            ERP Software
                            Development
                            <FaAngleRight size={20} />
                        </Link>
                        <Link to={`/ui-ux/8`}  className="px-4 py-4 xl:w-1/3 lg:py-5 flex text-start justify-between items-center gap-10 bg-[#171717] text-white rounded-xl text-sm font-semibold md:hover:bg-[#1468fb] md:hover:border-[#1468fb] cursor-pointer transition-all duration-300 transform shadow-lg">
                            Custom CRM
                            Development
                            <FaAngleRight size={20} />
                        </Link>

                    </div>

                    <div className="w-full h-auto flex flex-wrap gap-2 lg:gap-5 mt-8 lg:mt-6">
                        <Link to={`/ui-ux/9`} className="px-4 xl:w-1/3 py-4 lg:py-5 flex text-start justify-between items-center gap-10 bg-[#171717] text-white rounded-xl text-sm font-semibold md:hover:bg-[#1468fb] md:hover:border-[#1468fb] cursor-pointer transition-all duration-300 transform shadow-lg">
                            AR/VR
                            Development
                            <FaAngleRight size={20} />
                        </Link>
                        <Link to= {`/ui-ux/10`} className="px-4 py-4 xl:w-1/3 lg:py-5 flex text-start justify-between items-center gap-10 bg-[#171717] text-white rounded-xl text-sm font-semibold md:hover:bg-[#1468fb] md:hover:border-[#1468fb] cursor-pointer transition-all duration-300 transform shadow-lg">
                            IoT
                            Development
                            <FaAngleRight size={20} />
                        </Link>

                    </div>

                    <div className="w-full h-auto flex flex-wrap gap-2 lg:gap-5 mt-8 lg:mt-6">
                        <Link to={`/ui-ux/11`} className="px-4 xl:w-1/3 py-4 lg:py-5 flex text-start justify-between items-center gap-10 bg-[#171717] text-white rounded-xl text-sm font-semibold md:hover:bg-[#1468fb] md:hover:border-[#1468fb] cursor-pointer transition-all duration-300 transform shadow-lg">
                            Microservices
                            <FaAngleRight size={20} />
                        </Link>
                    </div>
                </div>
            </div>


            {/* Toggleable Card */}
            <div className="flex flex-col md:flex-row items-center mt-6 text-white bg-[#1c1c1c] rounded-2xl overflow-hidden shadow-lg lg:w-[90%] w-full mx-auto">
                {/* Left Image */}
            <div className="w-1/2">

                <div className="">
                    <img
                        src={tabData[activeTab].image}
                        alt={activeTab}
                        className=" object-cover "
                    />
                </div>
                </div>
                {/* Right Content */}
                <div className=" md:w-1/2 px-6  ">
                <div className="">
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

                                    <span className="text-gray-200 text-sm md:w-[95%]  w-full">{result.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <button className="mt-6 border-2 my-6 border-white text-white px-6 py-2 flex items-center gap-2 rounded-lg hover:bg-blue-500 hover:border-blue-500 transition">
                        View Success Story <FaChevronRight size={16} />
                    </button>
                    </div> 
                </div>
            </div>

            {/* Toggle Buttons */}
            <div className='w-full h-auto flex justify-center items-center'>
                <div className='bg-[#0d0d0d] py-2 px-7 flex gap-6 items-center rounded-xl shadow shadow-gray-800 md:py-3 md:px-14 md:gap-14'>
                    <button onClick={() => setActiveTab('IKEA')} className={`${activeTab === 'IKEA' ? 'text-white' : 'text-[#666666]'} text-base md:text-lg md:font-semibold cursor-pointer`}>Next-Gen Development</button>
                    <button onClick={() => setActiveTab('ActiDrive')} className={`${activeTab === 'ActiDrive' ? 'text-white' : 'text-[#666666]'} text-base md:text-lg md:font-semibold cursor-pointer`}>Code Evolution</button>
                </div>
            </div>
        </div>
    );
}

export default SoftwareDev;
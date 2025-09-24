import React from 'react'
import image from '../../assets/it1.jpg'
import { FaChevronRight } from "react-icons/fa";
function ITConsulting() {
    return (
        <>
            <div className="w-full h-auto bg-gradient-to-b from-[#000000] to-[#080035] px-5 md:px-10 lg:px-20 xl:px-32 lg:py-20 md:py-10 py-6">
                <div className=" gap-6 mx-auto flex flex-col md:flex-row justify-between  lg:py-10 pt-8">
                    {/* Left Section */}
                    <div className="text-left px-4">
                        <h1 className="text-4xl md:text-5xl  text-white font-bold py-2">Optimize & Grow with Expert IT Consulting
                        </h1>
                        <p className="text-2xl text-gray-300 mt-3 py-2">
                        Smart Strategies for a Future-Ready Business

                        </p>
                        <button className="mt-6 border-2 border-white text-white px-6 py-4 gap-6 flex justify-between items-center rounded-lg hover:bg-blue-500 hover:border-blue-500 transition">
                            Get the Full Rundown <span><FaChevronRight size={16} /></span>
                        </button>
                    </div>

                    {/* Right Section */}
                    <div className="mt-10 md:mt-0 md:w-1/2">
                        <p className="text-gray-300 text-lg md:px-6 w-[90%]">
                            As the powerhouse behind many organizations’ success, we provide strategic IT
                            consulting services to our clients, enabling them to unlock revenue trapped in
                            processes and silos.
                        </p>
                    </div>
                </div>



                <div className="flex  gap-4 flex-col md:flex-row-reverse items-center text-white bg-[#1c1c1c] rounded-2xl overflow-hidden shadow-lg   lg:w-[90%]   w-full  md:mt-12  mt-6 mx-auto">
                    {/* Left Image */}
                    <div className="w-full md:w-1/2 md:h-full  ">
                        <img
                            src={image}
                            alt="Consulting"
                            className="w-full h-auto  object-cover"
                        />
                    </div>

                    {/* Right Content */}
                    <div className="w-full md:w-1/2  ">
                        <div className='py-4  pr-6 px-4'>
                            <h2 className="md:text-3xl text-2xl font-semibold mb-3">
                                IT Consulting for a Global Bank
                            </h2>
                            <p className="text-gray-200 mb-5 text-[13px]">
                                AI-based consulting services for a global bank to optimize its ATM
                                operations and enhance customer service.
                            </p>

                            <div className="mb-6 ">
                                <p className="text-2xl font-bold py-2">Results</p>
                                <div className="flex  justify-between gap-4 items-center ">
                                    <div className=''>
                                        <p className="text-2xl font-bold">20%</p>
                                        <p className="text-gray-300  text-sm   ">Increase in Customer <br />Retention Rate</p>
                                    </div>
                                    <div className="h-16 w-0.5 bg-gray-500"></div>
                                    <div className=' '>
                                        <p className="text-2xl font-bold">35%</p>
                                        <p className="text-gray-300 pr-2 text-sm w-full">Reduction in Manual Processes</p>
                                    </div>
                                </div>
                            </div>

                            <button className="mt-6 border-2 border-white text-white px-4 py-2 rounded-lg flex items-center justify-between gap-6 hover:bg-blue-500 md:hover:border-blue-500 transition">
                                View Success Story <span><FaChevronRight size={16} /></span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ITConsulting
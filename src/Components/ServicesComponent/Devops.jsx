import React from 'react'
import { FaChevronRight } from "react-icons/fa";
import image from '../../assets/devops1.jpg'
import { Link } from 'react-router-dom';
function Devops() {
    return (
        <div className="bg-gradient-to-b from-[#000000] to-[#080035] text-white px-5 md:px-10 lg:px-20 xl:px-32 py-20 ">
            <div className=" mx-auto flex flex-col md:flex-row justify-between py-10">
 
                {/* Left Section */}
                <div className="text-left ">
                    <h1 className="text-3xl md:text-5xl font-bold py-2">Accelerate Development with DevOps Solutions
                    </h1>
                    <p className="text-xl text-gray-300 font-semibold mt-3 py-2">Faster, Smarter, and More Reliable Software Delivery
                    </p>
                    {/* <button className="mt-6 border-2 border-white  text-white px-6  flex gap-6 items-center justify-between py-4 rounded-xl hover:bg-blue-500 hover:border-blue-500 transition">
                    Streamline Your Development with DevOps →
                    <span><FaChevronRight size={16} /></span>
                    </button> */}
                </div>
 
                {/* Right Section */}
                <div className="mt-10 md:mt-0 md:w-1/2 pt-6">
                    <p className="text-gray-300 text-xl mb-6  ">
                        Engaged in an infinite loop of continuous integration and
                        continuous delivery, we speed up the development process and take your
                        business on a growth ride as you've never witnessed before.
                    </p>
                    <Link to={`/ui-ux/20`} className="bg-[#1c1c1c] px-6 py-4 rounded-lg text-white flex w-fit items-center justify-between gap-8 text-xl hover:bg-blue-500 -700 transition">
                        SecOps <span className="ml-2"><FaChevronRight size={16} /></span>
                    </Link>
                </div>
 
            </div>
 
 
 
 
            <div className="flex  gap-4 flex-col md:flex-row items-center text-white bg-[#1c1c1c] rounded-2xl overflow-hidden shadow-lg   lg:w-[90%]   w-full  md:mt-12 mt-6 mx-auto">
                {/* Left Image */}
                <div className="w-full md:w-1/2  ">
                    <img
                        src={image}
                        alt="Consulting"
                        className="w-full h-auto  object-cover"
                    />
                </div>
 
                {/* Right Content */}
                <div className="w-full md:w-1/2   ">
                    <div className='py-4 px-6'>
                        <h1 className="text-white text-2xl font-bold py-2">
                          <span className='text-4xl'> Guru</span>  <span className="text-white font-normal">शाला</span>
                        </h1>
                        <p className="text-gray-300 mb-5 text-[13px]">
                            An education app with complete DevOps and CI/CD automation to
                            provide glitch-free skill-based training and digital literacy to
                            students.
                        </p>
 
                        <div className="mb-6 ">
                            <p className="text-2xl font-bold py-2">Results</p>
                            <div className="flex items-center gap-9  justify-between  pt-2">
                                <div className=''>
                                    <p className="text-base md:text-xl font-bold   w-full">$2 Million+</p>
                                    <span className='text-gray-300 text-sm'> Raised in Funding</span>
                                </div>
                                <div className="h-16 w-px bg-gray-500"></div>
                                <div className='md:w-1/2 w-full'>
                                    <div className='  '>
                                        <p className="text-base md:text-xl font-bold   w-full">400%</p>
                                        <span className='text-gray-300 text-sm'> Reduction in Costs</span>
 
                                    </div>
                                </div>
                            </div>
                        </div>
 
                        <button className="mt-6 border-2 border-white text-white px-6 py-2 gap-6 flex items-center justify-between rounded-lg hover:bg-blue-500 hover:border-blue-500 transition">
                            View Success Story <span><FaChevronRight size={16} /></span>
                        </button>
                    </div>
                </div>
            </div>
 
 
 
        </div>
    )
}
 
export default Devops
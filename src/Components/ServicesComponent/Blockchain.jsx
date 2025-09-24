import React, { useState } from 'react';
import { FaAngleRight, FaChevronRight } from "react-icons/fa";
import Nova from '../../assets/blockchain1.jpg';
import Hotel from '../../assets/blockchain2.jpg';
import { Link } from 'react-router-dom';
const tabs = [
    {
        id: "Nova",
        title: "Nova Learning",
        image: Nova,
        description: "We eliminated the most crucial pain point of fraudulent course certifications for the EdTech industry with a blockchain-powered LMS.",
        results: [
            { label: "$2 Million+", detail: "Raised in Funding" },
            { label: "400%", detail: "Reduction in Costs" }
        ]
    },
    {
        id: "Empire",
        title: "Empire Learning",
        image: Hotel,
        description: "An education app with complete DevOps and CI/CD automation to provide glitch-free skill-based training and digital literacy to students.",
        results: [
            { label: "AI-Powered Analytics", detail: "Advanced Learning Insights" },
            { label: "Customizable Course Modules", detail: "Flexible Learning Paths" }
        ]
    }
];

const BlockChain = () => {
    const [activeTab, setActiveTab] = useState("Nova");
    const activeContent = tabs.find(tab => tab.id === activeTab);

    return (
        <div>
            <div className='w-full h-auto bg-[#000000] flex flex-col gap-10 md:flex-row md:justify-between py-20 xl:px-32 px-5 md:px-10 lg:px-20'>
                <div className='w-full h-auto flex flex-col gap-6 md:w-1/2'>
                    <h1 className='text-white text-3xl font-bold md:text-4xl xl:text-5xl'>Transform Your Business with Blockchain Technology
                    </h1>
                    <h3 className='text-white text-base md:text-xl'>Secure, Transparent & Decentralized Solutions for the Future
                    </h3>
                    {/* <div className="w-full h-auto flex flex-col mt-8">
                        <button className="mt-4 px-6 py-2.5 mr-auto border-2 flex justify-center items-center gap-2 border-white text-white rounded-xl text-sm sm:text-lg font-semibold md:hover:bg-[#1468fb] md:hover:border-[#1468fb] cursor-pointer transition-all duration-300 transform shadow-lg">
                            Get the Full Rundown <FaAngleRight size={20} />
                        </button>
                    </div> */}
                </div>
                <div className='w-full h-auto flex flex-col md:w-1/2 lg:w-[40%]'>
                    <p className='text-[#cccccc] lg:text-xl'>Leverage the power of blockchain to enhance security, transparency, and efficiency in your business operations. From smart contracts to decentralized applications (dApps) and enterprise blockchain solutions, Truwix helps you integrate cutting-edge blockchain technology to streamline transactions, eliminate intermediaries, and build trust with your users. Whether you're in finance, supply chain, healthcare, or any industry, we develop customized blockchain solutions tailored to your needs.
                        Secure Your Future with Blockchain →

                    </p>
                    <div className="w-full h-auto flex flex-wrap gap-2 lg:gap-5 mt-8 lg:mt-14">
                    <Link to={`/ui-ux/14`} className="px-6 xl:w-[44%] py-4 lg:py-5 text-start flex justify-between items-center gap-10 bg-[#171717] text-white rounded-xl text-sm font-semibold md:hover:bg-[#1468fb] md:hover:border-[#1468fb] cursor-pointer transition-all duration-300 transform shadow-lg">
                            NFT Marketplace Development <FaAngleRight size={20} />
                        </Link>
                        <Link to={`/ui-ux/15`} className="px-6 py-4 xl:w-[44%] lg:py-5 text-start flex justify-between items-center gap-10 bg-[#171717] text-white rounded-xl text-sm font-semibold md:hover:bg-[#1468fb] md:hover:border-[#1468fb] cursor-pointer transition-all duration-300 transform shadow-lg">
                            Metaverse Development <FaAngleRight size={20} />
                        </Link>
                        <Link to={`/ui-ux/16`}className="px-6 xl:pl-8 py-4 xl:w-[44%] text-start lg:py-7 flex justify-between items-center gap-10 bg-[#171717] text-white rounded-xl text-sm font-semibold md:hover:bg-[#1468fb] md:hover:border-[#1468fb] cursor-pointer transition-all duration-300 transform shadow-lg">
                            dApp Development <FaAngleRight size={20} />
                        </Link>
                    </div>
                </div>
            </div>

            <div className="bg-gradient-to-b from-[#000000] to-[#080035] flex flex-col items-center p-4 bg-black h-auto px-5 md:px-10 lg:px-20 xl:px-32 pb-10 gap-10">
                {/* Toggleable Card */}
                <div className="flex flex-col md:flex-row items-center text-white bg-[#1c1c1c] rounded-2xl overflow-hidden shadow-lg lg:w-[90%] w-full mx-auto">
                    {/* Left Image */}
                    <div className="w-full md:w-1/2">
                        <img
                            src={activeContent.image}
                            alt={activeContent.id}
                            className=" w-full h-auto object-cover"
                        />
                    </div>

                    {/* Right Content */}
                    <div className="w-full md:w-1/2 px-6 py-6">
                        <h1 className="text-white text-2xl font-bold py-2">{activeContent.title}</h1>
                        <p className="text-gray-200 mb-5 text-sm">{activeContent.description}</p>

                        {/* Results Section */}
                        <div className="mb-6">
                            <p className="text-2xl font-bold">Results</p>
                            <div className="flex items-center justify-between pt-2">
                                {activeContent.results.map((result, index) => (
                                    <div key={index} className="md:w-1/2 w-full">
                                        <p className="text-base md:text-xl font-bold md:w-[70%] w-full">{result.label}</p>
                                        <span className='text-xs sm:text-base text-gray-300'>{result.detail}</span>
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
                        <button onClick={() => setActiveTab('Nova')} className={`${activeTab === 'Nova' ? 'text-white' : 'text-[#666666]'} text-base md:text-lg md:font-semibold cursor-pointer`}>Nova</button>
                        <button onClick={() => setActiveTab('Empire')} className={`${activeTab === 'Empire' ? 'text-white' : 'text-[#666666]'} text-base md:text-lg md:font-semibold cursor-pointer`}>Empire</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BlockChain;
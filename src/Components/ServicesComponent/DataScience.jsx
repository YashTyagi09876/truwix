import React from "react";
import { FaAngleRight } from "react-icons/fa6";
import image1 from "../../assets/dataanalytics1.jpg";
import ProfileImg from "../../assets/neeraj.svg"; // Ensure correct image path
import { Link } from "react-router-dom";
const DataScience = () => {
    const data = {
        title: "Disruptive UI that redefined Pizza Hut's digital presence globally. Design thinking was employed to get the maximum results.",
        results: [
            {
                "App Downloads": "50k+",
                "Conversion Rate Increased": "30%",
            },
        ],
        
        image: image1,
        description: `We approached Appinventiv with a clear vision to build a robust
        and future-ready platform that could seamlessly integrate with the busy lifestyle
        of our customers while uplifting their overall experience and giving us a competitive edge.
        The Appinventiv team not only understood our vision but also enhanced the overall solution with
        their expertise. The end results exceeded our expectations with massive improvements in the
        user base and digital revenue for different brands.`,
        name: "Mohit Mendiratta",
        personImg: ProfileImg,
        post: "Director - Restaurant Technology",
        type: "Pizza Hut",
    };

    const { title, results, logo, image, description, name, personImg, post, type } = data;

    return (
        <div className="w-full h-auto flex flex-col px-5 md:px-10 gap-10 lg:px-20 xl:px-32 bg-black min-h-screen py-10 md:py-16 font-saira md:gap-20 xl:gap-28">

            {/* Header Section */}
            <div className="w-full h-auto flex flex-col gap-14 md:flex-row md:justify-between">
                <div className="w-full flex flex-col gap-6 md:w-1/2 lg:w-1/2">
                    <h1 className="text-white text-4xl font-semibold xl:text-5xl">
                        Unlock Insights with Data Science & Analytics

                    </h1>
                    <h3 className="text-white text-base md:text-xl">
                        Transform Raw Data into Actionable Intelligence

                    </h3>
                    {/* <div className="w-full h-auto flex flex-col mt-8">
                        <button className="mt-4 px-6 py-2.5 mr-auto border-2 flex justify-center items-center gap-2 border-white text-white rounded-xl text-sm sm:text-lg font-semibold md:hover:bg-[#1468fb] md:hover:border-[#1468fb] cursor-pointer transition-all duration-300 transform shadow-lg">
                            Get the Full Rundown
                            <FaAngleRight size={20} />
                        </button>
                    </div> */}
                </div>

                <div className="w-full flex flex-col md:w-1/2 lg:w-2/4">
                    <p className="text-[#cccccc] md:text-lg xl:text-xl">
                        Your business generates tons of data every day—why not use it to grow smarter? At Truwix, we help you analyze, visualize, and understand your data to make better decisions. From predicting trends to improving efficiency, our AI-powered analytics and business intelligence solutions turn raw data into clear, actionable insights
                    </p>
                     <div className="w-full h-auto flex flex-wrap gap-2 lg:gap-5 mt-8 lg:mt-14">
                                              <Link to={`/ui-ux/17`} className="px-4 xl:w-1/3 lg:px-6 py-4 lg:py-5 flex text-start justify-between items-center gap-10 bg-[#171717] text-white rounded-xl text-sm font-semibold md:hover:bg-[#1468fb] md:hover:border-[#1468fb] cursor-pointer transition-all duration-300 transform shadow-lg">
                                              Business Intelligence
                                                  <FaAngleRight size={20} />
                                              </Link>
                                              <Link to={`/ui-ux/18`} className="px-4 py-4 xl:w-1/3 lg:px-6 lg:py-5 flex text-start justify-between items-center gap-10 bg-[#171717] text-white rounded-xl text-sm font-semibold md:hover:bg-[#1468fb] md:hover:border-[#1468fb] cursor-pointer transition-all duration-300 transform shadow-lg">
                                                 
                                              Data Engineering
                                                  <FaAngleRight size={20} />
                                              </Link>
                  
                                          </div>
                </div>
            </div>

            {/* Case Study Section */}
            <div className="w-full flex flex-col gap-8 lg:gap-14">
                <div className="w-full flex flex-col gap-10 md:flex-row-reverse">

                    {/* Case Study Image */}
                    <div className="w-full h-80 rounded-xl overflow-hidden relative md:w-1/2 md:h-auto lg:w-2/3">
                        <img
                            src={image}
                            alt={`${type} Case Study`}
                            className="w-full h-full object-cover"
                         
                        />
                        <div className="w-full h-full bg-black opacity-50 absolute top-0"></div>
                        <div className="w-full text-white h-full flex flex-col justify-end absolute top-0 z-20 px-4 pb-4 lg:px-8 lg:pb-8">
                            {/* <img src={logo} alt={`${type} Logo`} className="w-40 object-cover" loading="lazy" /> */}
                            <p className="text-xs mb-6 lg:w-2/3 lg:text-sm mt-4 font-semibold">{title}</p>
                            <div className="w-full flex flex-col">
                                <h1 className="font-semibold text-xl mb-4 md:text-2xl">Results</h1>
                                <div className="w-full flex gap-2">
                                    {Object.entries(results[0]).map(([key, value], i) => (
                                        <div key={i} className="flex flex-col w-1/2 lg:w-1/3">
                                            <span className="font-semibold md:text-xl lg:text-3xl">{value}</span>
                                            <span className="text-xs md:text-sm">{key}</span>
                                        </div>
                                    ))}
                                    <div className="hidden w-1/3 lg:flex lg:justify-end lg:items-end">
                                        <span className="text-sm cursor-pointer md:hover:text-[#1761e8] transition-all">
                                            View Success Story
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Testimonial Section */}
                    <div className="w-full flex flex-col bg-[#0d0d0d] p-4 rounded-xl md:w-1/2 lg:w-1/2 lg:p-8">
                        <img src={logo} alt={`${type} Logo`} className="w-40 object-cover" loading="lazy" />
                        <p className="text-white text-sm lg:text-base mt-4">{description}</p>
                        <div className="w-full flex gap-4 mt-7 lg:mt-10">
                            <img src={personImg} alt={`${name} Photo`} className="w-14 h-14 rounded-full" loading="lazy" />
                            <div className="w-full">
                                <h1 className="text-white font-semibold">{name}</h1>
                                <h3 className="text-[#b2b2b2] font-semibold text-sm sm:text-base xl:w-2/3">{post}</h3>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

        </div>
    );
};

export default DataScience;

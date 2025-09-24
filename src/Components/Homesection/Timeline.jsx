import { useEffect, useState } from "react";
import Image1 from "../../assets/2018.jpg";
import Image2 from "../../assets/2019.jpg";
import Image3 from "../../assets/2020.jpg";
import Image4 from "../../assets/2021.jpg";
import Image5 from "../../assets/2022.jpg";
import Image6 from "../../assets/2023.jpg";
import Image8 from "../../assets/2024.jpg";
import Image9 from "../../assets/2025.jpg";

const timelineData = [
    {
        year: 2018,
        image:Image1,
        description: "Innovation became our driving force. We embraced emerging technologies, enhanced our service offerings, and strengthened our core team. Our ability to solve complex challenges set us apart, paving the way for bigger opportunities."
    },
    {
        year: 2019,
        image:Image2,
        description: "This was a breakthrough year. We took on large-scale projects, expanded into new markets, and gained industry recognition. Our name became synonymous with reliability, innovation, and cutting-edge solutions."
    },
    {
        year: 2020,
        image:Image3,
        description: "The world faced unprecedented challenges, and so did businesses everywhere. As industries shifted towards digital-first solutions, we stepped up—helping companies transition, adapt, and thrive in a rapidly changing landscape. Our resilience proved our strength."
    },
    {
        year: 2021,
        image:Image4,
        description: "Our expertise in AI, cloud computing, and automation propelled us forward. We expanded our services, onboarded new talent, and delivered solutions that transformed businesses. It wasn’t just about growth—it was about making a difference."
    },
    {
        year: 2022,
        image:Image5,
        description: "Technology never stands still, and neither do we. We deepened our focus on advanced analytics, AI-driven solutions, and digital transformation strategies. Our ability to push boundaries made us a leader in the industry."
    },
    {
        year: 2023,
        image:Image6,
        description: "Collaboration became the key to our continued success. We formed strategic partnerships with global enterprises, offering them tailor-made solutions that accelerated their growth. Our footprint expanded, and so did our influence."
    },
    {
        year: 2024,
        image:Image8,
        description: "This year marked our boldest expansion yet. We explored new technologies, entered new domains, and continued to challenge the status quo. Our commitment to innovation and excellence remained stronger than ever."
    },
    {
        year: 2025,
        image: Image9,
        description: "Today, Truwix Tech Solutions stands at the forefront of technology, shaping the future with intelligence, creativity, and passion. From a small idea in 2015 to a powerhouse of innovation, our journey has been nothing short of extraordinary—and this is just the beginning."
    },
    
];

export default function Timeline() {
    const [activeYear, setActiveYear] = useState(2018);
    const [animationDirection, setAnimationDirection] = useState("forward");
    animationDirection === "forward" ? "animate-slideDown" : "animate-slideUp"

    const activeData = timelineData.find((item) => item.year === activeYear)


    const handleYearChange = (year) => {
        setAnimationDirection(year > activeYear ? "forward" : "backward");
        setActiveYear(year);
    };

    return (
        <div className="bg-[#010916] text-white min-h-screen flex flex-col justify-center items-center px-10 relative overflow-x-hidden">
            <h1 className="text-xl font-semibold md:text-2xl lg:text-3xl xl:text-4xl 2xl:text-6xl mb-10 xl:mb-14"> Our Journey: <span className='text-[#B69AE3]'>From Vision to Reality
            </span></h1>


            {/* Year Header with animation wrapper */}
            <div className="text-center ">
                <div
                    key={`year-${activeYear}`}
                    className={`absolute z-30 ${animationDirection === "forward"
                            ? "animate-slideDown"
                            : "animate-slideUp"
                        }`}
                >
                    <h1 className={`${animationDirection === "backward" ? "animate-slideDown" : "animate-slideUp"} xl:text-[230px] xl:text-6xl md:text-5xl text-4xl font-bold text-[#1163fb] absolute z-30  lg:top-10 top-60 left-1/2 transform -translate-x-1/2`}>
                        {activeYear}
                    </h1>
                </div>
            </div>

            {/* Content Section */}
            <div className="flex flex-col  lg:flex-row lg:justify-between items-center  md:w-[80%]  w-full mx-auto pt-10 py-10">
                {/* Image with animation wrapper */}
                <div
                    key={`img-${activeYear}`}
                    className={`${animationDirection === "backward" ? "animate-slideDown" : "animate-slideUp"}`}
                >
                    <img
                        src={activeData?.image}
                        alt="Award"
                        className=" rounded-lg md:w-60 lg:w-95 w-50 shadow-lg mb-4 lg:mb-0 lg:mr-8 -rotate-15 sm:-top-6 "
                    />
                </div>

                {/* Description with animation wrapper */}
                <div
                    key={`desc-${activeYear}`}
                    className={`${animationDirection === "backward" ? "animate-slideDown" : "animate-slideUp"} lg:w-1/2 w-full flex justify-end relative z-50`}
                >
                    <p className="lg:text-base md:text-sm w-full lg:w-[70%]  px-4 text-gray-300 text-sm relative top-20 z-40 font-semibold">
                        {activeData.description}
                    </p>
                </div>
            </div>

            {/* Timeline Controls */}
            <div className="mt-20 w-full lg:w-[90%] cursor-pointer z-40 relative overflow-y-hidden scrollbar-hide flex justify-center items-center mx-auto ">
                {/* Timeline line */}
                <div className="absolute top-3.5 sm:top-5 left-0 min-w-lg sm:min-w-xl md:min-w-4xl lg:min-w-6xl xl:w-full ml-auto border-t border-blue-600"></div>

                {/* Scrollable buttons container */}
                <div className="flex md:gap-6 lg:gap-10 xl:gap-14 px-4 h-auto items-center">
                    {timelineData.map((item) => (
                        <button
                            key={item.year}
                            onClick={() => handleYearChange(item.year)}
                            className={`flex-shrink-0 min-w-[80px] md:min-w-[100px] text-center py-4 top-5 text-sm relative transition-all ${activeYear === item.year ? "text-[#1163fb]" : "text-gray-400"
                                }`}
                        >
                            {item.year}
                            <span
                                className={`absolute top-[-13px] left-1/2 -translate-x-1/2 w-8 h-4 sm:w-12 sm:h-6 border border-[#1163fb] rounded-full ${activeYear === item.year ? "bg-[#1163fb]" : "bg-black"
                                    }`}
                            ></span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
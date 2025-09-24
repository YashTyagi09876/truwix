import React from "react";
import Home from "../assets/Home2.png";
import { CheckCircle } from "lucide-react";
import Navbar from "../Components/Navbar";

const ThankYouPage = () => {
    const steps = [
        {
            title: "Receive a reply",
            description:
                "Our business analyst team will meet you to discuss and define project requirements and project scope in detail.",
        },
        {
            title: "Project quote and proposal",
            description:
                "Our analyst will provide detailed project proposal including cost estimate, project plan and project delivery timeline. Project starts as soon as you approve them.",
        },
        {
            title: "Start Project",
            description:
                "Dedicated project manager (single point of contact) + designer + developers will start working on the project.",
        },
    ];

    return (
        <>
            <div className='w-full h-auto bg-[#010916] flex flex-col'>
                <div className="pt-6 relative z-50">
                    <Navbar />
                </div>
                <div className="md:max-w-5xl mt-4 w-full mx-auto flex flex-col h-auto lg:px-20 md:px-12 px-4 py-10">
                    <div className="md:max-w-4xl w-full">
                        <h1 className="text-2xl md:text-4xl xl:text-6xl font-bold text-white text-center">
                            Thank You. We Have Received Your Email
                        </h1>
                        <p className="text-gray-400 mt-2 lg:text-2xl md:text-xl text-sm py-4 text-center">
                            Our business development team is looking into your requirements & will get back to you at the earliest.
                        </p>
                    </div>
                    <div className="mt-10 flex flex-col items-center justify-center gap-10">
                        <img src={Home} className="w-full max-w-lg" alt="Thank you" />
                    </div>

                    <div className="text-start mt-20">
                        <h1 className="lg:text-5xl md:text-3xl text-xl font-bold text-white text-center">
                            What to expect next?
                        </h1>
                        <p className="text-gray-400 mt-2 lg:text-[23px] md:text-lg text-sm py-4 text-center">
                            We know you must be curious to know what would happen next. Here is how the process would unfold.
                        </p>
                    </div>

                    <div className="mt-10">
                        <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

                            {/* Step 1 */}
                            <div className="flex flex-row gap-6 md:gap-8 items-start mb-8">
                                <div className="w-10 flex flex-col items-center">
                                    <CheckCircle className="text-orange-400 w-7 h-7 sm:w-8 sm:h-8" />
                                    <div className="w-0.5 h-24 sm:h-24 bg-orange-400 mt-2"></div>
                                </div>
                                <div className="flex flex-col w-full">
                                    <h3 className="text-lg sm:text-xl md:text-xl font-semibold text-white">
                                        Receive a reply
                                    </h3>
                                    <p className="text-gray-400 mt-2 text-sm sm:text-base leading-relaxed">
                                        Our business analyst team will meet you to discuss and define project requirements and project scope in detail.
                                    </p>
                                </div>
                            </div>

                            {/* Step 2 */}
                            <div className="flex flex-row gap-6 md:gap-8 items-start mb-8">
                                <div className="w-10 flex flex-col items-center">
                                    <CheckCircle className="text-orange-400 w-7 h-7 sm:w-8 sm:h-8" />
                                    <div className="w-0.5 h-28 sm:h-24 bg-orange-400 mt-2"></div>
                                </div>
                                <div className="flex flex-col w-full">
                                    <h3 className="text-lg sm:text-xl md:text-xl font-semibold text-white">
                                        Project quote and proposal
                                    </h3>
                                    <p className="text-gray-400 mt-2 text-sm sm:text-base leading-relaxed">
                                        Our analyst will provide detailed project proposal including cost estimate, project plan and project delivery timeline. Project starts as soon as you approve them.
                                    </p>
                                </div>
                            </div>

                            {/* Step 3 */}
                            <div className="flex flex-row gap-6 md:gap-8 items-start">
                                <div className="w-10 flex flex-col items-center">
                                    <CheckCircle className="text-orange-400 w-7 h-7 sm:w-8 sm:h-8" />
                                </div>
                                <div className="flex flex-col w-full">
                                    <h3 className="text-lg sm:text-xl md:text-xl font-semibold text-white">
                                        Start Project
                                    </h3>
                                    <p className="text-gray-400 mt-2 text-sm sm:text-base leading-relaxed">
                                        Dedicated project manager (single point of contact) + designer + developers will start working on the project.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ThankYouPage;

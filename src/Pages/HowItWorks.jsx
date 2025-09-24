import React from 'react';
import Navbar from '../Components/Navbar';
import { useEffect } from 'react';
import Footer from '../Components/Footer';

const HowItWorks = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const processSteps = [
        {
            title: "Discovery",
            description: [
                "  We start by understanding your unique business requirements, challenges, and goals",
                "  Our team conducts in-depth research and analysis to identify the best-fit solutions.",
            ],
        },
        {
            title: "Planning",
            description: [
                " Based on the insights gathered, we develop a comprehensive project plan",
                " This includes defining the scope, timeline, and key milestones to keep your project on track",
            ],
        },
        {
            title: "Design",
            description: [
                "Our experienced designers create intuitive and visually appealing user interfaces. We prioritize user experience to ensure your solutions are engaging and easy to use.",
                "We prioritize user experience to ensure your solutions are engaging and easy to use",

            ]

        },
        {
            title: "Development",
            description: [
                "Our skilled developers bring your vision to life, leveraging the latest technologies.",
                "We follow agile methodologies to ensure seamless collaboration and rapid iterations",
            ]
        },
        {
            title: "Testing",
            description: [
                "Rigorous quality assurance measures are in place to identify and address any issues.",
                "We conduct thorough testing to ensure the reliability and performance of your solutions",
            ]
        },
        {
            title: "Deployment",
            description: [
                "Once the development and testing phases are complete, we deploy your solutions",
                "Our team provides comprehensive training and support to ensure a smooth transition",
            ]
        },
        {
            title: "Maintenance",
            description: [
                "We don't just build and forget. We provide ongoing maintenance and support.",
                "Our team is dedicated to keeping your solutions up-to-date and secure",
            ]
        }
    ];

    return (
        <div className='w-full h-auto bg-[#010916]'>
            <div className="pt-6 relative z-50">
                <Navbar />
            </div>

            <div className="text-white p-6 flex justify-center">
                <div className="max-w-6xl w-full">
                    <h1 className="text-2xl md:text-[62px] font-bold text-center mb-4">
                        How It Works
                    </h1>
                    <p className="text-center text-gray-400 text-sm sm:text-[20px] mb-8 md:mb-12">
                        At Truwix, we follow a proven and collaborative approach to ensure the success of your project:

                    </p>

                    <div className="space-y-8 md:space-y-12 px-4 sm:px-6 lg:px-8">
                        {processSteps.map((step, index) => (
                            <div
                                key={index}
                                className="bg-gray-800 rounded-lg p-6 md:p-8 transition-all duration-300 hover:bg-gray-700"
                            >
                                <div className="flex items-start gap-4 md:gap-6">
                                    <div className="bg-blue-600 text-white rounded-full h-12 w-12 md:h-16 md:w-16 flex items-center justify-center text-xl md:text-2xl font-bold">
                                        {index + 1}
                                    </div>
                                    <div className="flex-1">
                                        <h2 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">
                                            {step.title}
                                        </h2>
                                        <div className="text-gray-400 text-base md:text-lg space-y-2">
                                            {step.description.map((line, lineIndex) => (
                                                <p key={lineIndex} className="leading-relaxed">
                                                    {line}
                                                </p>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
       <Footer/>
        </div>
    );
};

export default HowItWorks;

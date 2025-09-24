import React from 'react';
import { FaAngleRight } from "react-icons/fa6";
import uiuxImage from '../../../assets/ux1.png';
import uiuxImage2 from '../../../assets/ux2.jpg';
import Section from '../UI/Section'
import Navbar from '../../Navbar'
import Footer from '../../Footer';
import { useParams } from 'react-router-dom';
import { servicesData } from '../../../data';

function UIUX() {
    const { id } = useParams(); // get dynamic index
    console.log(typeof (id))
    const selectedCase = servicesData.find((data) => data.id == id) || servicesData[0];
    console.log("selected", selectedCase);
    const caseStudies = [
        {
            title: "Mobile Banking App Redesign",
            challenge: "Outdated interface causing low user retention",
            solution: "Modern UX flow with biometric authentication",
            results: {
                "Engagement Increase": "65%",
                "User Retention": "40%"
            },
            image: uiuxImage
        },
        {
            title: "E-commerce Platform UI Overhaul",
            challenge: "Complex checkout process leading to cart abandonment",
            solution: "Streamlined 3-step checkout with guest options",
            results: {
                "Conversion Boost": "120%",
                "Checkout Time Reduced": "55%"
            },
            image: uiuxImage2
        }
    ];

    const processSteps = [
        { title: "Research & Discovery", description: "User interviews and market analysis" },
        { title: "Wireframing", description: "Low-fidelity prototype creation" },
        { title: "UI Design", description: "Visual design system implementation" },
        { title: "Testing", description: "User testing and iteration" }
    ];


    console.log("selected", selectedCase)

    return (
        <div className='w-full h-auto
     bg-black'>
            <div className="pt-6 relative z-50">
                <Navbar />
            </div>
            <div className='bg-gradient-to-b from-[#000000] to-[#080035] w-full h-auto flex flex-col px-5 md:px-10 gap-8 lg:px-20   py-10 md:py-16 font-saira'>
                <h1 className='text-white text-4xl md:text-5xl xl:text-6xl font-bold mb-6 w-[90%] text-center'>
                    {selectedCase.title}
                </h1>
                {/* Hero Section */}
                <div className='w-full flex flex-col md:flex-row  justify-center gap-10'>
                    <div className='md:w-1/2 w-full'>

                        <p className='text-white text-lg md:text-[18px]'>
                            {selectedCase.description.slice(0, 800)}...............
                        </p>
                    </div>
                    <div className='md:w-1/2 w-full flex items-center'>
                        <div className=' w-full bg-gradient-to-r from-blue-600 to-purple-600 p-1 rounded-2xl '>
                            <div className='bg-black rounded-xl p-8'>
                                <h3 className='text-white text-xl mb-4'>Our Approach</h3>
                                <ul className='space-y-4 text-gray-300'>
                                    {Object.values(selectedCase.text1).map((step, index) => (
                                        <li key={index} className='flex items-center gap-4'>
                                            <div className='w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center'>
                                                {index + 1}
                                            </div>
                                            <div>
                                                <h4 className='text-white'>{step}</h4>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Case Studies */}
                <div className='space-y-16 '>
                    {caseStudies.map((selectedCase, index) => (


                        <div key={index} className='grid md:grid-cols-2 gap-8 '>
                            <div className='relative rounded-2xl overflow-hidden'>
                                <img
                                    src={selectedCase.image}

                                    alt={selectedCase.title}

                                    className='w-full h-full object-cover'
                                />
                                <div className='absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent' />
                            </div>

                            <div className='flex flex-col justify-center'>
                                <h3 className='text-white text-2xl md:text-3xl mb-4'>{selectedCase.title1}</h3>
                                <div className='mb-6'>
                                    <p className='text-gray-400 mb-2'>
                                        <span className='text-blue-400'>Challenge:</span> {selectedCase.challenge}
                                    </p>
                                    <p className='text-gray-400'>
                                        <span className='text-green-400'>Solution:</span> {selectedCase.solution}
                                    </p>
                                </div>
                                <div className='grid grid-cols-2 gap-4  '>
                                    {Object.entries(selectedCase.results).map(([key, value]) => (
                                        <div key={key} className='bg-gray-900 p-4 rounded-xl'>
                                            <p className='text-blue-400 text-2xl font-bold'>{value}</p>
                                            <p className='text-gray-300 text-sm'>{key}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA Section */}
                <div className='bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-center mt-16'>
                    <h2 className='text-white text-3xl mb-4'>Ready to Transform Your Digital Experience?</h2>
                    <button className='bg-white text-black px-8 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-all'>
                        Start Your Project Now
                    </button>
                </div>

            </div>
            <Section />
            <Footer />
        </div>
    );
}

export default UIUX;
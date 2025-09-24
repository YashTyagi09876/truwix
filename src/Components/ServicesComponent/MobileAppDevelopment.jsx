import React, { useState } from 'react'
import { FaAngleRight } from "react-icons/fa6";

import { Link } from 'react-router-dom';
import image1 from '../../assets/mobile1.jpg'
import image2 from '../../assets/mobile2.jpg'
function MobileAppDevelopment() {
    const [index, setIndex] = useState(0);

    const data = [
        {
            title: "This mobile app provides personalized astrology, daily horoscopes, tarot card readings, and other spiritual services. It connects users with live astrologers and offers premium features for in-depth guidance.",
            results: [
                {
                    'Received in Series B Fundng': '$52 Million',
                    'Mobile App Downloads': '2 Million+',
                }
            ],
         
            text: "Accurate, Insightful, and Easy to Use",
            image: image1,
            description: 'This app provides spot-on daily horoscopes and insightful tarot readings, making it a great companion for anyone interested in astrology. The user interface is smooth, intuitive, and easy to navigate, ensuring a seamless experience.What sets this app apart is its accuracy and depth—whether you’re looking for daily guidance, love and career insights, or a deeper understanding of your zodiac sign, it delivers meaningful and personalized readings. The tarot card interpretations are detailed yet easy to understand, making them perfect for both beginners and seasoned astrology enthusiasts.With its beautiful design, regular updates, and reliable predictions, this app is definitely a must-have for astrology lovers. It’s not just informative but also fun and engaging, making it a great addition to your daily routine!',
            name: 'Billy Lan',
            personImg: '',
            post: 'CTO and Co-founder, JobGet'
        },
        {
            title: "This mobile app helps users discover job opportunities, projects, and career growth options based on their location and interests. With a user-friendly interface, categorized job listings, and personalized recommendations, it simplifies the job search process.",
            results: [
                {
                    'Received in Pre-Seed Funding': '$500K',
                    'Recognized as the Best FinTech Startup at Seamless Awards': '#1',
                }
            ],
          
            text: "Find Your Dream Job Effortlessly with This Powerful Job Search App",
            image: image2,
            description: "This app made my job search super easy! The categorized listings and location-based recommendations helped me find relevant IT jobs quickly, saving me hours of scrolling through unrelated postings.The user interface is clean, intuitive, and easy to use, making the entire job-hunting process seamless. I also appreciate the advanced filters that allow me to narrow down jobs based on salary, experience level, and company preferences. Plus, real-time notifications ensure I never miss out on new opportunities.Whether you're actively job hunting or just exploring career options, this app is a game-changer. Highly recommended for anyone looking for a smooth and efficient way to find the right job!",
            name: 'Simon Wing',
            personImg: '',
            post: 'co-Founder & CEO, EdFundo'
        },
    ]

    return (
        <div className='bg-gradient-to-b from-[#000000] to-[#080035]  w-full h-auto flex flex-col px-5 md:px-10 gap-10 lg:px-20 xl:px-32 bg-black min-h-screen py-10 md:py-16 fonnt-saira md:gap-20 xl:gap-28'>
            <div className='w-full h-auto flex flex-col gap-14 md:flex-row md:justify-between'>
                <div className='w-full h-auto flex flex-col gap-6 md:w-1/2 lg:w-1/3'>
                    <h1 className='text-white text-4xl font-semibold md:text-5xl xl:text-6xl'>Mobile App<br /> Development</h1>
                    <h3 className='text-white text-base md:text-xl '>Elevate User Experience with Cutting-Edge Mobile Solution
                    </h3>
                 
                </div>
                <div className='w-full h-auto flex flex-col md:w-1/2 lg:w-2/4'>
                    <p className='text-[#cccccc] md:text-lg xl:text-[18px]'>No matter your niche, industry, or product, we create mobile apps that boost your market position and captivate users. With DevOps and agile methodologies, we craft seamless, high-performance apps that deliver real value while ensuring a futuristic and user-friendly experience.

                        .</p>
                    <div className="w-full h-auto flex flex-wrap gap-2 lg:gap-5 mt-8 lg:mt-14">
                        <Link to={`/ui-ux/2`}  className="px-6 xl:w-1/3 py-4 lg:py-5 flex text-start justify-between items-center gap-10 bg-[#171717] text-white rounded-xl text-sm font-semibold md:hover:bg-[#1468fb] md:hover:border-[#1468fb] cursor-pointer transition-all duration-300 transform shadow-lg">
                            Product Consulting
                            <FaAngleRight size={20} />
                        </Link>
                        <Link to={`/ui-ux/3`}  className="px-6 py-4 xl:w-1/3 lg:py-5 flex text-start justify-between items-center gap-10 bg-[#171717] text-white rounded-xl text-sm font-semibold md:hover:bg-[#1468fb] md:hover:border-[#1468fb] cursor-pointer transition-all duration-300 transform shadow-lg">
                            Mobile-First
                            Design
                            <FaAngleRight size={20} />
                        </Link>
                        <Link to={`/ui-ux/4`}  className="px-6 xl:pl-8 py-4 xl:w-1/3 lg:py-7  flex justify-between items-center gap-10 bg-[#171717] text-white rounded-xl text-sm font-semibold md:hover:bg-[#1468fb] md:hover:border-[#1468fb] cursor-pointer transition-all duration-300 transform shadow-lg">
                            PWA
                            <FaAngleRight size={20} />
                        </Link>
                    </div>
                </div>
            </div>
            <div className='w-full h-auto flex flex-col gap-8 lg:gap-14'>
                <div className='w-full h-auto flex flex-col gap-10 md:flex-row'>
                    <div className='w-full h-80 rounded-xl overflow-hidden relative md:w-1/2 md:h-auto lg:w-2/3'>
                        <img src={data[index].image} alt="image" className='w-full h-full' />
                        <div className='w-full h-full inset-0 bg-black opacity-50 absolute top-0'></div>
                        <div className='w-full text-white h-full flex flex-col justify-end absolute top-0 z-20 px-4 pb-4 lg:px-8 lg:pb-8'>
                            {/* <img src={data[index].logo} alt="" className='w-40 object-cover' /> */}
                            <p className='text-xs mb-6 lg:w-2/3 lg:text-sm mt-4 font-semibold'>{data[index].title}</p>
                            <div className='w-full h-auto flex flex-col'>
                                <h1 className='font-semibold text-xl mb-4 md:text-2xl'>Results</h1>
                                <div className='w-full h-auto flex gap-2'>
                                    {Object.entries(data[index].results[0]).map(([key, value], i) => (
                                        <div key={i} className='flex flex-col w-1/2 lg:w-1/3'>
                                            <span className='font-semibold md:text-xl lg:text-3xl'>{value}</span>
                                            <span className='text-xs md:text-sm'>{key}</span>
                                        </div>
                                    ))}
                                    <div className='hidden w-1/3 h-auto lg:flex lg:justify-end lg:items-end'>
                                        <span className='text-sm cursor-pointer md:hover:text-[#1761e8] duration-300 ease-in-out transition-all'>View Success Story</span>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                    <div className='w-full h-auto flex flex-col bg-[#0d0d0d] p-4 rounded-xl md:w-1/2 lg:1/3 lg:p-8'>
                    <h1 className='lg:text-3xl  md:text-xl text-white'>{data[index].text}</h1>
                        {/* <img src={data[index].logo} alt="logo" className='w-40 object-cover' /> */}
                        <p className='text-white text-sm lg:text-base mt-4'>{data[index].description}</p>
                        <div className='w-full h-auto flex gap-4 mt-7 lg:mt-10'>
                            <div className='w-auto h-auto'>
                                <img src="" alt="" className='w-14 h-14 bg-gray-400 rounded-full' />
                            </div>
                            <div className='w-full h-auto'>
                                <h1 className='text-white font-semibold'>{data[index].name}</h1>
                                <h3 className='text-[#b2b2b2] font-semibold text-sm sm:text-base xl:w-2/3'>{data[index].post}</h3>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='w-full h-auto flex justify-center items-center'>
                    <div className='bg-[#0d0d0d] py-2 px-7 flex gap-6 items-center rounded-xl shadow shadow-gray-800 md:py-3 md:px-14 md:gap-14'>
                        <button onClick={() => setIndex(0)} className={`${index === 0 ? 'text-white' : 'text-[#666666]'} text-base md:text-lg md:font-semibold cursor-pointer`}>AstroGuide</button>
                        <button onClick={() => setIndex(1)} className={`${index === 1 ? 'text-white' : 'text-[#666666]'} text-base md:text-lg md:font-semibold cursor-pointer`}>JobConnect</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MobileAppDevelopment
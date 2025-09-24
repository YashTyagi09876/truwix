import React, { useState } from 'react'
import { FaAngleRight } from "react-icons/fa6";
import image1 from '../../assets/service1.jpeg'
import image2 from '../../assets/product2.jpg'
import {Link } from 'react-router-dom'


function ProductDesign() {
    const [index, setIndex] = useState(0);

    const data = [
        {
            title: "DEarmark Organic’s Moringa Powder is a powerhouse of protein, iron, fiber, and calcium, with anti-inflammatory benefits and a matcha-like taste.",
            results: [
                {
                    'App Downloads': '50k+',
                    'Conversion Rate Increased': '30%',
                }
            ],

            image: image1,
            text: "Powerful Organic Moringa Superfood Powder",
            description: 'I ve been using this Moringa powder for a month now, and I can definitely feel the difference. I have more energy throughout the day without needing as much caffeine, which is a huge plus. My focus has improved, and I don’t experience that mid-afternoon slump as much anymore. It mixes well into my smoothies, oatmeal, and even teas, with a mild, slightly earthy taste that isn’t overpowering.What I really like is knowing that it’s packed with essential nutrients—vitamins, minerals, and antioxidants—so I’m getting a natural health boost without any artificial additives. I’ve also noticed subtle improvements in my digestion and skin, which is a nice bonus. The fact that it’s an all-natural superfood makes it even better.',
            name: 'Mohit Mendiratta',
            personImg: '',
            post: 'Director -  Technology Americana Group (kuwait Food Co.)',
            type: 'Pizza Hut'
        },
        {
            title: "This image presents a refreshing lemon-mint juice can from the brand Origin Juice. The packaging is designed with a vibrant green theme, emphasizing freshness and natural ingredients.",
            results: [
                {
                    'Increase in Conversion Rate': '23%',
                    'Rating on App Stores': '4.5/5',
                }
            ],

            image: image2,
            text: "A Brand Committed to Quality, Innovation, and Wellness",
            description: "This product is associated with Truwix, a company known for its commitment to high-quality consumer goods. Whether through branding, packaging, or distribution, Truwix ensures that every product reflects its dedication to innovation, excellence, and authenticity in the beverage industry.What sets Truwix apart is its focus on sourcing premium ingredients, maintaining strict quality standards, and delivering a product that customers can trust. From carefully crafted formulations to thoughtful packaging, every detail is designed to provide a superior experience. The company also values sustainability and transparency, making sure that consumers know exactly what they're getting.",
            name: 'Arijit Bhattacharyya',
            personImg: '',
            post: 'Product Head - Digital',
            type: "Domino's"
        },
    ]

    return (
        <div className='bg-gradient-to-b from-[#000000] to-[#080035]  w-full h-auto flex flex-col px-5 md:px-10 gap-10 lg:px-20 xl:px-32 bg-black min-h-screen py-10 md:py-16 font-saira md:gap-20 xl:gap-28'>
            <div className='w-full h-auto flex flex-col gap-14 md:flex-row md:justify-between'>
                <div className='w-full h-auto flex flex-col gap-6 md:w-1/2'>
                    <h1 className='text-white text-4xl font-semibold md:text-5xl xl:text-6xl'>Product Design<br /> & Ideation</h1>
                    <h3 className='text-white text-base md:text-xl '>Transform Your Ideas into Reality with User-Centric, Functional, and Visually Stunning Designs
                    </h3>

                </div>
                <div className='w-full h-auto flex flex-col md:w-1/2 lg:w-[40%]'>
                    <p className='text-[#cccccc] md:text-lg xl:text-[18px]'>We bring your vision to life with our end-to-end product design and ideation services. Our approach focuses on understanding user needs, crafting intuitive experiences, and delivering designs that are both functional and visually compelling. Whether you're starting from scratch or refining an existing concept, we ensure a seamless journey from ideation to execution.
                    </p>
                    <div className="w-full h-auto flex flex-col mt-8 lg:mt-14">
                        <Link  to={`/ui-ux/1`} className="mt-4 px-6 py-4 lg:py-5 mr-auto flex justify-center items-center gap-10 lg:gap-20 bg-[#171717] text-white rounded-xl text-sm sm:text-lg font-semibold md:hover:bg-[#1468fb] md:hover:border-[#1468fb] cursor-pointer transition-all duration-300 transform shadow-lg">
                            UI/UX
                            <FaAngleRight size={20} />
                        </Link>
                    </div>
                </div>
            </div>
            <div className='w-full h-auto flex flex-col gap-8 lg:gap-14'>
                <div className='w-full h-auto flex flex-col gap-10 md:flex-row-reverse'>
                    <div className='w-full h-80 rounded-xl overflow-hidden relative md:w-1/2 md:h-auto lg:w-2/3'>
                        <img src={data[index].image} alt="image" className='w-full h-full' />
                        <div className='w-full h-full inset-0 bg-black opacity-50 absolute top-0'></div>
                        <div className='w-full text-white h-full flex flex-col justify-end absolute top-0 z-20 px-4 pb-4 lg:px-8 lg:pb-8'>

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
                        <button onClick={() => setIndex(0)} className={`${index === 0 ? 'text-white' : 'text-[#666666]'} text-base md:text-lg md:font-semibold cursor-pointer`}>MoringaBoost</button>
                        <button onClick={() => setIndex(1)} className={`${index === 1 ? 'text-white' : 'text-[#666666]'} text-base md:text-lg md:font-semibold cursor-pointer`}>RefreshMint</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductDesign
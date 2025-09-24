import React from 'react';
import service from '../../assets/service.jpg';
import { Link } from 'react-router-dom';
const Service = () => {

    return (
        <>
            <div className='w-full flex flex-col gap-12 md:py-16 bg-black px-3 sm:px-10 lg:px-20 py-6' >
                {/* Header Section */}
                <div className='w-full mt-6 flex flex-col md:flex-row justify-between gap-6 md:px-5'>
                    <div className=' md:w-1/2 w-full'>
                        <h1 className='w-full text-2xl lg:text-[55px] sm:text-3xl  font-bold text-white'>
                            Specialized <span className='text-[#e1bbfb] '>services to</span> <br />
                            <span className='text-[#e1bbfb]'>bring </span> your brand .
                        </h1>
                    </div>
                    <div className='md:w-1/2 w-full flex md:justify-end'>
                        <div className='  md:w-[60%] w-full flex flex-col'>
                            <h1 className='text-white text-[24px] font-bold'>About us</h1>
                            <p className='text-gray-400 text-sm   lg:text-[16px] mt-2 px-1 '>
                            At Truwix, we craft digital experiences that make an impact by blending creativity, technology, and strategy.  From stunning visuals to seamless development, we elevate your brand and bring your ideas to life..
                            </p>
                        </div>
                    </div>
                </div>

                {/* Content Section */}
                <div className='w-full flex flex-col lg:flex-row justify-center items-center gap-6  '>
                    <div className='w-full h-auto  md:h-[455px] xl:h-[580px] rounded-3xl  relative '>
                        <img src={service} className='w-full h-full ' alt="Service" />
                        <div className='absolute top-0  w-full h-full p-14 flex flex-col gap-4  '>
                            <h1 className='md:text-[25px]   text-[16px] text-white '>720+ project launched</h1>
                            <p className='text-[#FFFFFF99] md:text-[18px]  text-[12px] w-[80%] '> With over 720 successful projects, we’ve built a reputation for delivering results-driven digital solutions. Each project is a unique journey, combining creativity and strategy to reflect your vision. Our passion lies in crafting experiences that resonate and drive success. Ready to start your journey with us?
                            </p>

                            <Link to="/Carieer"><button className=" px-3 py-2 font-semibold text-black bg-gradient-to-t from-[#C9A1FF] to-white rounded-lg shadow-lg border lg:mt-10 border-blue-400 hover:from-purple-400 hover:to-white transition-all">
                            Begin Your Success Story

                            </button>
                            </Link>
                        </div>
                    </div>

                    <div className='w-full flex justify-between h-full gap-6 md:px-5 px-0'>
                        <div className='w-full h-auto flex flex-col justify-between gap-6 items-center'>
                            {/* Card 1 */}
                            <div className="card w-full p-4 xl:p-9 md:h-1/3 border-2 border-black  bg-gradient-to-r from-[#060B21] to-[#0E142F] flex flex-col lg:flex-row items-center gap-6 lg:gap-12 rounded-3xl">
                                <h1 className="text-white text-lg sm:text-xl md:text-2xl font-bold md:w-1/3 w-full text-center lg:text-left">
                                    Clients Worldwide
                                </h1>
                                <p className="text-white text-sm sm:text-base md:text-sm lg:text-base w-full md:w-2/3 text-center lg:text-left">
                                We create exceptional digital solutions that connect brands with audiences worldwide. Every project is a creative adventure driven by collaboration and innovation.
                                </p>
                            </div>

                            {/* Card 2 */}
                            <div className=' card w-full p-4 xl:p-10 md:h-1/3 border-2 border-black  bg-gradient-to-r from-[#060B21] to-[#0E142F] flex flex-col lg:flex-row items-center gap-6 lg:gap-12 rounded-3xl '
                            >
                                <h1 className='text-white text-lg sm:text-xl md:text-2xl font-bold md:w-1/3 w-full text-center lg:text-left'>Years of Experience</h1>
                                <p className='text-white text-sm sm:text-base md:text-sm lg:text-base w-full md:w-2/3 text-center lg:text-left'>
                                With years of experience, we blend creativity and precision to push digital innovation. Our passion drives us to craft solutions that are both beautiful and effective.

                                </p>
                            </div>

                            {/* Card 3 */}
                            <div className=' card w-full p-4 xl:p-10 md:h-1/3 border-2 border-black bg-gradient-to-r from-[#060B21] to-[#0E142F] flex flex-col lg:flex-row items-center gap-6 lg:gap-12 rounded-3xl '
                            >
                                <h1 className='text-white text-lg sm:text-xl md:text-2xl font-bold md:w-1/3 w-full text-center lg:text-left'>Winning Creativity</h1>
                                <p className='text-white text-sm sm:text-base md:text-sm lg:text-base w-full md:w-2/3 text-center lg:text-left'>
                                Creativity drives us. We transform bold ideas into digital masterpieces that captivate, inspire, and leave lasting impressions. Let’s craft something unforgettable together.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Service;

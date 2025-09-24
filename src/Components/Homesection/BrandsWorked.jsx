import React from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from "gsap/ScrollTrigger";
import logo from '../../assets/logo.png'

gsap.registerPlugin(ScrollTrigger);

const GrowthBar = (props) => {

    return (
        <div id='main-container' className=' w-[13vw] sm:w-[120px] h-auto flex justify-center items-center flex-col  transition-all '>
            <img src={logo} alt="" className='mb-4 w-60' />
            <div className="line w-[1.5px] h-[50px] bg-[#054867] relative"></div>
            <div className={`bottomDiv w-[100%] bg-[#00A8F3] relative flex border-r-2 border-r-blue-300 items-center   flex-col justify-end text-white hover:bg-blue-300 hover:cursor-pointer`} style={{ height: props.height }}>
                <p >{props.num}</p>
                <p className='text-center text-[12px] md:text-[16px]'>{props.text}</p>
                <div className='outerRing absolute left-[50%] transform -translate-x-[50%] top-0 -translate-y-[50%] bg-blue-200 backdrop-blur-3xl opacity-70 w-[25px] h-[25px] rounded-full '> <div className="dot w-[15px] h-[15px] bg-blue-400 rounded-full absolute left-[50%] transform -translate-x-[50%] top-[50%] -translate-y-[50%] "></div></div>
            </div>

        </div>
    )
}



const Growth = () => {
    useGSAP(() => {
        gsap.from(".service", {
            y: -70,
            opacity: 0,
            duration: 1.2,
            scrollTrigger: {
                trigger: ".main",
                scroller: "body",
                start: "50% 100%",
                end: "50%  0%",

            }
        })
        gsap.from(".line", {
            x: "-150%",
            duration: 1,
            scrollTrigger: {
                trigger: ".main",
                scroller: "body",
                start: "50% 100%",
                end: "50%  40%",

            }
        })
    })


    return (
        <>
            <h1 className='text-white font-bold text-center bg-[#010916] text-2xl md:text-[45px]'>Trusted by Leading <span className='text-[#B69AE3]'>Brands</span></h1>
            <p className='text-white bg-[#010916] px-[5vw] text-sm sm:text-base text-center'>Partnering with top brands to create innovative, high-quality solutions that drive success and lasting impact.</p>
            <div className='w-full h-screen hidden sm:flex bg-[#010916] justify-center items-center overflow-hidden relative '>
                <div className="main w-auto h-auto bg-[#010916]  flex items-end overflow-hidden relative ">
                    <div className="services-container-main absolute top-0 left-0 w-[80%]  h-[50%] flex flex-col items-center justify-start gap-4">
                        <div className="service-container-1 w-[50%] h-[50px] flex items-center relative justify-between">
                            <div className="line w-[100%] h-[1px] bg-gray-500 absolute" ></div>
                            <div className='service border-1 border-gray-400 inline px-2 text-white rounded-sm bg-[#010916] z-10'> Cordova </div>
                            <div className='service border-1 border-gray-400 inline px-2 text-white rounded-sm bg-[#010916] z-10'> Cordova </div>
                            <div className='service border-1 border-gray-400 inline px-2 text-white rounded-sm bg-[#010916] z-10'> Cordova </div>

                        </div>

                        <div className="service-container-2 w-[90%] h-[50px] flex items-center relative justify-between self-start ml-[40px]">
                            <div className="line w-[100%] h-[0.5px] bg-gray-500 absolute" ></div>
                            <div className='service border-1 border-gray-400 inline px-2 text-white rounded-sm bg-[#010916] z-10'> Cordova </div>
                            <div className='service border-1 border-gray-400 inline px-2 text-white rounded-sm bg-[#010916] z-10'> Cordova </div>
                            <div className='service border-1 border-gray-400 inline px-2 text-white rounded-sm bg-[#010916] z-10'> Cordova </div>
                            <div className='service border-1 border-gray-400 inline px-2 text-white rounded-sm bg-[#010916] z-10'> Cordova </div>

                        </div>


                        <div className="service-container-3 w-[75%] h-[50px] flex items-center relative justify-between self-start ml-[80px]">
                            <div className="line w-[100%] h-[0.5px] bg-gray-500 absolute" ></div>
                            <div className='service border-1 border-gray-400 inline px-2 text-white rounded-sm bg-[#010916] z-10'> Cordova </div>
                            <div className='service border-1 border-gray-400 inline px-2 text-white rounded-sm bg-[#010916] z-10'> Cordova </div>
                            <div className='service border-1 border-gray-400 inline px-2 text-white rounded-sm bg-[#010916] z-10'> Cordova </div>
                            <div className='service border-1 border-gray-400 inline px-2 text-white rounded-sm bg-[#010916] z-10'> Cordova </div>


                        </div>

                        <div className="service-container-4 w-[65%] h-[50px] flex items-center relative justify-between self-start ml-[20px]">
                            <div className="line w-[100%] h-[0.5px] bg-gray-500 absolute" ></div>
                            <div className='service border-1 border-gray-400 inline px-2 text-white rounded-sm bg-[#010916] z-10'> Cordova </div>
                            <div className='service border-1 border-gray-400 inline px-2 text-white rounded-sm bg-[#010916] z-10'> Cordova </div>
                            <div className='service border-1 border-gray-400 inline px-2 text-white rounded-sm bg-[#010916] z-10'> Cordova </div>


                        </div>


                    </div>
                    <GrowthBar height={"80px"} num={"50+"} text={"Digital Solutions"} />
                    <GrowthBar height={"80px"} num={"50+"} text={"Digital Solutions"} />
                    <GrowthBar height={"80px"} num={"50+"} text={"Digital Solutions"} />
                    <GrowthBar height={"80px"} num={"50+"} text={"Digital Solutions"} />
                    <GrowthBar height={"80px"} num={"50+"} text={"Digital Solutions"} />
                    <GrowthBar height={"80px"} num={"50+"} text={"Digital Solutions"} />
                    <GrowthBar height={"130px"} num={"80+"} text={"Digital Solutions"} />
                    <GrowthBar height={"180px"} num={"90+"} text={"Digital Solutions"} />
                    <GrowthBar height={"230px"} num={"100+"} text={"Digital Solutions"} />
                    <GrowthBar height={"300px"} num={"125+"} text={"Digital Solutions"} />
                    <GrowthBar height={"370px"} num={"150+"} text={"Digital Solutions"} />

                </div>
            </div>
            <div className='w-full h-auto sm:hidden bg-[#010916]  justify-center items-center pt-8' >
                <div className="main w-auto h-auto bg-[#010916]    flex items-end overflow-x-hidden relative px-2">
                    <div className="services-container-main absolute top-0 left-0 w-[80%]  h-[50%] flex flex-col items-center justify-start gap-4  pt-[30px]">
                        <div className="service-container-1 w-[90%] h-[50px] flex items-center relative justify-between">
                            <div className="line w-[100%] h-[1px] bg-gray-500 absolute" ></div>
                            <div className='service border-1 border-gray-400 inline px-2 text-white rounded-sm bg-[#010916] z-10 text-[14px]'> Cordova </div>
                            <div className='service border-1 border-gray-400 inline px-2 text-white rounded-sm bg-[#010916] z-10 text-[14px]'> Cordova </div>
                            <div className='service border-1 border-gray-400 inline px-2 text-white rounded-sm bg-[#010916] z-10 text-[14px]'> Cordova </div>


                        </div>

                        <div className="service-container-2 w-[65%] h-[50px] flex items-center relative justify-between self-start ml-[40px]">
                            <div className="line w-[100%] h-[1px] bg-gray-500 absolute" ></div>
                            <div className='service border-1 border-gray-400 inline px-2 text-white rounded-sm bg-[#010916] z-10 text-[14px]'> Cordova </div>
                            <div className='service border-1 border-gray-400 inline px-2 text-white rounded-sm bg-[#010916] z-10 text-[14px]'> Cordova </div>


                        </div>


                        <div className="service-container-3 w-[55%] h-[50px] flex items-center relative justify-between self-start ml-[10px]">
                            <div className="line w-[100%] h-[1px] bg-gray-500 absolute" ></div>
                            <div className='service border-1 border-gray-400 inline px-2 text-white rounded-sm bg-[#010916] z-10 text-[14px]'> Cordova </div>
                            <div className='service border-1 border-gray-400 inline px-2 text-white rounded-sm bg-[#010916] z-10 text-[14px]'> Cordova </div>


                        </div>




                    </div>
                    <GrowthBar height={"80px"} num={"50+"} />
                    <GrowthBar height={"80px"} num={"50+"} />
                    <GrowthBar height={"80px"} num={"50+"} />
                    <GrowthBar height={"130px"} num={"80+"} />
                    <GrowthBar height={"180px"} num={"90+"} />
                    <GrowthBar height={"230px"} num={"100+"} />
                    <GrowthBar height={"300px"} num={"125+"} />
                    <GrowthBar height={"370px"} num={"150+"} />

                </div>
            </div>
        </>

    )

}

export default Growth
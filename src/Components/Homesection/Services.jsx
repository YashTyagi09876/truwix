import React from 'react';
import { MdOutlineSettings } from "react-icons/md";
import icon1 from "../../assets/Icon1.svg";
import icon2 from "../../assets/Icon2.svg";
import icon3 from "../../assets/Icon3.svg";
import icon4 from "../../assets/Icon4.svg";
import icon5 from "../../assets/Icon1.svg";

const Services2 = () => {

  const products = [
    {
      name: "Graphic Design",
      image: icon1,
      price: 19.99,
      description: "Great design leaves a lasting impact. We craft unique visuals that capture attention and tell your brand’s story with creativity and style.",
      category: "Electronics",

    },
    {
      name: "App Designing",
      image: icon2,
      price: 29.99,
      description: "Your app deserves a stunning, user-friendly design. We craft intuitive experiences that keep users engaged, perfecting every detail from wireframes to final designs. Let’s create something people love.",
      category: "Electronics",

    },
    {
      name: "Brand Awarness",
      image: icon3,
      price: 29.99,
      description: "Make your brand unforgettable with strategies that capture attention and build trust. From digital campaigns to creative storytelling, we help you stand out and grow your impact.",
      category: "Electronics",
      rating: 4.5,
    },
    {
      name: "Web Design & Development",
      image: icon4,
      price: 29.99,
      description: "A great website combines beauty and performance. We craft fast, responsive, and user-friendly sites that engage visitors and convert them into customers. Let’s build your digital home.",
      category: "Electronics",
      rating: 4.5,
    },
    {
      name: "Ads Designing",
      image: icon5,
      price: 29.99,
      description: "Capture attention and drive action with stunning ad designs. We create ads that look great and deliver results, ensuring your message shines in social media or online campaigns. Let’s make every ad count.",
      category: "Electronics",
      rating: 4.5,
    },
    {
      name: "Analytics & Reporting",
      image: icon1,
      price: 29.99,
      description: "Success starts with understanding what works. Our detailed reports provide clear insights into your performance, helping you focus on growth while we track the numbers. Let’s turn data into smarter decisions.",
      category: "Electronics",
      rating: 4.5,
    },
  ];

  return (
    <>
      <div className="bg-black w-full h-auto text-white py-6">
        {/* Header Section */}
        <div className="flex w-full justify-center">
          <button className="w-[120px] h-[36px] bg-gray-500 text-[#E1BBFB] cursor-pointer rounded-full ml-1 flex items-center justify-center my-4 gap-2">
            <span>
              <MdOutlineSettings size={20} />
            </span>
            Services
          </button>
        </div>

        {/* Title Section */}
        <div className="flex flex-col items-center">
          <h1 className="text-2xl md:text-[68px] mb-5 font-bold  text-center ">
            Your Path to <span className="text-[#E1BBFB]">Digital</span> Excellence
          </h1>
          <p className='text-sm md:text-[16px] mt-2 text-center text-gray-300 md:px-10 xl:px-20'>
          At Truwix, we’re more than just a digital solutions provider—we’re your partner in transformation.  From strategy to execution, we craft innovative solutions tailored to your unique business needs.  With creativity and technology, we help you navigate the digital landscape for lasting success..
          </p>
        </div>

        {/* Product Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 px-4 md:px-16 mt-10   ">
          {products.map((product, index) => (
            <div key={index} className=" card h-auto  rounded-3xl border-2 border-[#1a1f34] bg-gradient-to-r from-[#060B21] to-[#0E142F] shadow-2xl p-4  " >
              <div className='w-20 h-20 bg-[#090e26] rounded-full border-2  border-[#1a1f34] flex justify-center items-center my-5'>
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-[32px] h-[32px]   text-start flex justify-center items-center"
                />
              </div>
              <h2 className="text-[24px] font-semibold text-white  mb-1">{product.name}</h2>
              <p className="text-[18px`] mb-5 ">{product.description}</p>
            </div>
          ))}
        </div>

      </div>

    </>
  );
};

export default Services2;

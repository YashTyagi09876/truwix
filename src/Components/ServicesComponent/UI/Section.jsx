import React from "react";
import  image from '../../../assets/ui.webp'

export default function HeroSection() {
  return (
    <section
    className="relative h-[400px] bg-cover bg-center bg-no-repeat flex items-center justify-center text-white"
    style={{ backgroundImage: `url(${image})` }}
    >
  
    <div className="absolute inset-0 bg-black/50 bg-opacity-60"></div>
    <div className="relative z-10 text-center px-4 md:px-10">
      <h1 className="text-3xl md:text-5xl font-bold mb-4">
        Kickstart Your Dream Project With Us
      </h1>
      <p className="text-md md:text-lg font-semibold mb-6 max-w-2xl mx-auto">
        We have worked with some of the best innovative ideas and brands in the world across industries.
      </p>
      <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded">
        Initiate a Partnership
      </button>
    </div>
  </section>
  
  );
}

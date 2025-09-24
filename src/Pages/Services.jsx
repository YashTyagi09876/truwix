import NavBar from "../Components/Navbar.jsx";
import { useEffect, useState } from 'react';
import { FaAngleRight } from "react-icons/fa6";
import { motion, useAnimation } from 'framer-motion';
import ProductDesign from "../Components/ServicesComponent/ProductDesign.jsx";
import MobileAppDevelopment from "../Components/ServicesComponent/MobileAppDevelopment.jsx";
import ITConsulting from "../Components/ServicesComponent/ITConsulting.jsx";
import Devops from "../Components/ServicesComponent/Devops.jsx";
import DigitalTransformation from "../Components/ServicesComponent/DigitalTransformation.jsx";
import CloudServices from "../Components/ServicesComponent/CloudServices.jsx";
import BlockChain from "../Components/ServicesComponent/Blockchain.jsx";
import SoftwareDev from "../Components/ServicesComponent/SoftwareDev.jsx";
import DataScience from "../Components/ServicesComponent/DataScience.jsx";
import AiMl from "../Components/ServicesComponent/AiMl.jsx";
import Particles from "../Components/Particles";
import Footer from "../Components/Footer";
import Skill from "../Components/ServicesComponent/Skill.jsx";
import Web from '../Components/ServicesComponent/Web.jsx'

const Services = () => {
  const sections = [
    { id: "product-design", label: "Product Design & Ideation" },
    { id: "mobile-app-dev", label: "Mobile App Dev" },
    { id: "digital-transformation", label: "Digital Transformation" },
    { id: "software-dev", label: "Software Development" },
    { id: "cloud-services", label: "Cloud Services" },
    { id: "blockchain", label: "Blockchain Services" },
    { id: "data-science", label: "Data Science & Analytics" },
    { id: "ai-ml", label: "AI & ML" },
    { id: "it-consulting", label: "IT Consulting" },
    { id: "devops", label: "DevOps" },
  ];

  const [activeSection, setActiveSection] = useState("");
  const controls = useAnimation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.2,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
          controls.start({ opacity: 1, y: 0 });
        }
      });
    }, observerOptions);

    sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [controls]);

  return (
    <>
      <div className="w-full bg-black/90">
        

        <div className="pt-6 relative z-50 w-full">
          <NavBar />
        </div>

        {/* Main content container */}
        <div className="relative z-20 font-saira h-full "> 
          {/* Hero Section */}
          <div className="flex flex-col pt-52 sm:pt-0 sm:justify-center items-center w-full relative z-50 h-full">
          <div className="fixed inset-0 z-10 ">
          <Particles
            particleColors={['#ffffff', '#ffffff']}
            particleCount={400}
            particleSpread={20}
            speed={0.4}
            particleBaseSize={200}
            moveParticlesOnHover={true}
            alphaParticles={true}
            disableRotation={false}
          />
        </div>
            <div className="max-w-5xl sm:h-[60vh] flex justify-end items-center flex-col mb-20 sm:mb-0 px-8 lg:px-24 relative z-50">
              <motion.h1
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-xl sm:text-4xl text-center md:text-5xl font-bold leading-tight sm:mb-7 bg-clip-text text-transparent bg-gradient-to-r from-[#b1a0fc] via-[#a474fc] to-[#e9c39d]"
              >
                <span>Discover, </span>
                <span>Develop, </span>
                <span>Deploy</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-sm lg:text-xl text-gray-300 sm:text-lg text-center font-medium md:leading-10 my-5 sm:mb-10"
              >
                The true potential of your business with our digital<br />
                engineering services
              </motion.p>
              <div className="w-full h-auto flex flex-col justify-center items-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-4 px-6 py-2.5 mx-auto border-2 flex justify-center items-center gap-2 border-white text-white rounded-xl text-sm sm:text-lg font-semibold hover:bg-[#1468fb] hover:border-[#1468fb] cursor-pointer transition-all duration-300 transform shadow-lg"
                >
                  Let's Discuss Opportunities
                  <FaAngleRight size={20} />
                </motion.button>
              </div>
            </div>

            {/* Sticky Section Navigation */}
            <div className="h-auto hidden relative z-50 lg:sticky lg:top-6 lg:z-40 lg:flex p-3 w-[95%] border my-28 px-8 lg:px-24 border-gray-400 flex-wrap justify-center items-center bg-black/80 backdrop-blur-sm rounded-xl">
              {sections.map((section, index) => (
                <motion.a
                  key={index}
                  href={`#${section.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(section.id);
                  }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className={`text-sm font-bold p-2 flex-1 text-center cursor-pointer transition-all duration-300 ease-in-out ${
                    activeSection === section.id
                      ? "text-[#1468fb] glow"
                      : "text-gray-300 hover:text-[#1468fb]"
                  }`}
                >
                  {section.label}
                </motion.a>
              ))}
            </div>

            {/* Sections with IDs */}
            <div className="relative z-10">
            <motion.div
              id="product-design"
              initial={{ opacity: 0, y: 50 }}
              animate={controls}
              transition={{ duration: 0.8 }}
            >
              <ProductDesign />
            </motion.div>
            <motion.div
              id="mobile-app-dev"
              initial={{ opacity: 0, y: 50 }}
              animate={controls}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <MobileAppDevelopment />
            </motion.div>
            <motion.div
              id="digital-transformation"
              initial={{ opacity: 0, y: 50 }}
              animate={controls}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <DigitalTransformation />
            </motion.div>
            <motion.div
              id="software-dev"
              initial={{ opacity: 0, y: 50 }}
              animate={controls}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <SoftwareDev />
            </motion.div>
            <motion.div
              id="cloud-services"
              initial={{ opacity: 0, y: 50 }}
              animate={controls}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <CloudServices />
            </motion.div>
            <motion.div
              id="blockchain"
              initial={{ opacity: 0, y: 50 }}
              animate={controls}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <BlockChain />
            </motion.div>
            <motion.div
              id="data-science"
              initial={{ opacity: 0, y: 50 }}
              animate={controls}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <DataScience />
            </motion.div>
            <motion.div
              id="ai-ml"
              initial={{ opacity: 0, y: 50 }}
              animate={controls}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <AiMl />
            </motion.div>
            <motion.div
              id="it-consulting"
              initial={{ opacity: 0, y: 50 }}
              animate={controls}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <ITConsulting />
            </motion.div>
            <motion.div
              id="devops"
              initial={{ opacity: 0, y: 50 }}
              animate={controls}
              transition={{ duration: 0.8, delay: 0.9 }}
            >
              <Devops />
            </motion.div>
            <Skill/>
            <Web/>
            </div>
          </div>
        </div>
      </div>
      <div className="relative z-50 w-full  bg-black mt-auto">
        <Footer />
      </div>
      
    </>
  );
};

export default Services;
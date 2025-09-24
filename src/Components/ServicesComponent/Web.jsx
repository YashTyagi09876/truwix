import React from "react";
import { motion } from "framer-motion";
import {
  FaCogs,
  FaLightbulb,
  FaCode,
  FaBug,
  FaRocket
} from "react-icons/fa";

const steps = [
  {
    title: "Project Initialization",
    subtitle: "1. Resources Allocation & Documentation",
    icon: <FaCogs className="text-2xl text-gray-400" />,
    image: "https://dummyimage.com/150x150/1e293b/ffffff&text=Init",
    color: "text-gray-500"
  },
  {
    title: "Conceptualization",
    subtitle: "2. Visualization Research & Analysis",
    icon: <FaLightbulb className="text-2xl text-blue-800" />,
    image: "https://dummyimage.com/150x150/1e3a8a/ffffff&text=Concept",
    color: "text-blue-900"
  },
  {
    title: "Designing & Development",
    subtitle: "3. Artwork, Client Approval & Coding",
    icon: <FaCode className="text-2xl text-sky-500" />,
    image: "https://dummyimage.com/150x150/0284c7/ffffff&text=Design+%26+Dev",
    color: "text-sky-700"
  },
  {
    title: "Testing",
    subtitle: "4. Quality Check & Bug Removal",
    icon: <FaBug className="text-2xl text-pink-500" />,
    image: "https://dummyimage.com/150x150/db2777/ffffff&text=Testing",
    color: "text-pink-600"
  },
  {
    title: "Final Launch",
    subtitle: "5. Code Transfer",
    icon: <FaRocket className="text-2xl text-yellow-500" />,
    image: "https://dummyimage.com/150x150/facc15/000000&text=Launch",
    color: "text-yellow-600"
  }
];


export default function WebAppProcess() {
  return (
    <div className="bg-[#010916] h-auto p-8">
      <h1 className="text-4xl font-bold text-center text-white mb-2">
        Web Applications
      </h1>
      <h2 className="text-xl text-center mb-12 text-gray-600">
        Design & Development Process
      </h2>
      <div className="flex flex-col md:flex-row items-center justify-center gap-10">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            className="flex flex-col items-center text-center max-w-xs"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
          >
            <img
              src={step.image}
              alt={step.title}
              className="w-32 h-32 object-contain mb-4"
            />
            <div className={`${step.color} font-bold text-lg`}>{step.title}</div>
            <div className="text-sm text-gray-500 mt-1">{step.subtitle}</div>
            <div className="mt-2">{step.icon}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

import React, { useState } from "react";
import { useEffect } from "react";
import Navbar from "../Components/Navbar";
import Section1 from "../Components/Businescomponent/Section1";
import Section2 from "../Components/Businescomponent/Section2";
import Section3 from "../Components/Businescomponent/Section3";
import BusinessAdvisoryRole from "../Components/Businescomponent/Section4";
import TopBusinessAdvisors from "../Components/Businescomponent/Section5";
import ProjectJourney from "../Components/Businescomponent/Section6";
import BusinessAdvisorDashboard from "../Components/Businescomponent/Section7";
import { jwtDecode } from "jwt-decode";
import { BUSINESS_ADVISOR } from "../Utils/enum";
import Footer from "../Components/Footer";
// import BusinessAdvisorContact from '../Components/Businescomponent/ContactForm';

function Business() {
  const [businessAdvisor, setBusinessAdvisor] = useState(false);

  useEffect(() => {
    const token = JSON.parse(localStorage.getItem("token"));
    if (token) {
      const decoded = jwtDecode(token);
      if (decoded.role === BUSINESS_ADVISOR) {
        setBusinessAdvisor(true);
      }
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="w-full  h-auto bg-[#010916] ">
      <div className="pt-6 relative z-50">
        <Navbar />
      </div>
      <div className="py-8 text-center px-4 lg:pt-16 flex flex-col justify-center items-center">
        <h1 className="text-white lg:text-[70px] md:text-[50px] pt-4 text-2xl sm:text-3xl text-center  font-bold w-[80%]">
          {" "}
          Join the Truwix Business Advisor Network
        </h1>
        <p className=" text-[16px] md:text-[18px] w-full text-[#D1D1D1] px-4  py-4 lg:w-[70%]  mx-auto  pt-6  ">
        Partner with Truwix to unlock new opportunities and drive business success. Our program connects experienced advisors Innovating for Growth, Empowering Success with companies seeking expert guidance. Let's collaborate and create impactful strategies together.
        {" "}
        </p>
        {/* <h1 className='text-white text-[16px] md:text-[24px]'>Have questions? Reach out to us—we're here to help!
        </h1> */}
      </div>
      {businessAdvisor ? null : <Section3 />}
      <Section1 />
      <Section2 />
      <TopBusinessAdvisors />
      <BusinessAdvisoryRole />
      <ProjectJourney />
      <Footer/>
      {/* <BusinessAdvisorContact isAuthenticated={false} /> */}
    </div>
  );
}

export default Business;

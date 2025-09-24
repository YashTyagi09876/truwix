import React from "react";
import { Link } from "react-router-dom";
function Section3() {

  const products = [
    {
      buttonLabel: "Marketing",
      name: "Marketing Specialist",
      location: ["Fulltime", "Office", " Location-49/26, Site 4, Industrial Area, Sahibabad, Ghaziabad, Uttar Pradesh 201010"],
      description:
        " Plan and execute digital marketing campaigns to boost brand awareness and lead generation. Manage social media, content marketing, and email campaigns to engage with the target audience. Analyze marketing performance and optimize strategies for better reach and conversions. Creativity and a strong analytical mindset are key for this role.",
      category: "Marketing",
    },
    {
      buttonLabel: "SEO",
      name: "SEO Analyst",
      location: ["Fulltime", "Office", " Location-49/26, Site 4, Industrial Area, Sahibabad, Ghaziabad, Uttar Pradesh 201010"],
      description:
        "Improve website rankings and organic traffic through keyword research, on-page and off-page SEO, and technical audits. Work on link-building strategies and optimize content for better visibility. Monitor search engine trends and update strategies accordingly. Experience with SEO tools like SEMrush, Ahrefs, and Google Analytics is required.",
      category: "SEO",
    },
    {
      name: "Graphic Designer",
      buttonLabel: "Content",
      location: ["Fulltime", "Office", " Location-49/26, Site 4, Industrial Area, Sahibabad, Ghaziabad, Uttar Pradesh 201010"],
      description:
        "Create visually stunning designs for social media, websites, and branding materials. Develop engaging marketing assets, including infographics, advertisements, and banners. Collaborate with marketing and content teams to ensure consistency in brand visuals. Proficiency in Adobe Creative Suite (Photoshop, Illustrator) is essential.",
      category: "Content",
      Link: "/contact1",
    },
    {
      name: "UI/UX Designer",
      buttonLabel: "Content",
      location: ["Fulltime", "Office", " Location-49/26, Site 4, Industrial Area, Sahibabad, Ghaziabad, Uttar Pradesh 201010"],
      description:
        "Design user-friendly and visually appealing interfaces using tools like Figma and Adobe XD. Create wireframes, prototypes, and user flows to enhance the user experience. Work closely with developers and stakeholders to ensure seamless design implementation. Strong understanding of usability principles and design trends is essential.",
      category: "Design",
    },
    {
      name: "App Developer",
      buttonLabel: "Content",
      location: ["Fulltime", "Office", " Location-49/26, Site 4, Industrial Area, Sahibabad, Ghaziabad, Uttar Pradesh 201010"],
      description:
        "Build high-performance mobile applications with smooth functionality and modern UI/UX. Work with APIs, frameworks, and cloud integrations to develop scalable solutions. Debug and optimize applications for better performance and user engagement. Experience in Swift (iOS) or Kotlin/Java (Android) is a plus",
      category: "Development",
    },
    {
      name: "Ads Expert ",
      buttonLabel: "Content",
      location: ["Fulltime", "Office", " Location-49/26, Site 4, Industrial Area, Sahibabad, Ghaziabad, Uttar Pradesh 201010"],
      description:
        "Develop and manage high-converting ad campaigns across Google, Facebook, and LinkedIn. Conduct A/B testing, optimize bids, and analyze performance metrics to improve ROI. Work on audience targeting and ad creatives to maximize engagement. Knowledge of PPC strategies and analytics tools is required.",
      category: "Marketing",
    },
  ];

  return (
    <div className="w-full px-4 md:px-20 mt-2 py-10 md:pb-20 ">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product, index) => (
          <Link to="/Careerpage"
            key={index}
            className="h-auto rounded-3xl bg-gradient-to-r from-[#060B21] to-[#0E142F] border-2 border-[#E1BBFB] shadow-2xl p-6 transition-transform duration-300 hover:scale-105"
            style={{ boxShadow: "inset 0 0 6px #E1BBFB" }}
          >
            <Link to="/Careerpage"> <div className="w-[100px] rounded-3xl bg-[#e1bbfb] border flex justify-center items-center my-4">
              <Link to="/careerpage"> <button className="px-3 py-1 text-sm font-medium">
                {product.buttonLabel}
              </button></Link>
            </div>
            </Link>

            <h2 className="text-lg md:text-xl font-semibold text-white mb-3">
              {product.name}
            </h2>
            <div className="flex flex-wrap gap-4 text-white text-sm mt-2">
              {product.location.map((item, index) => (
                <span key={index} className="text-gray-300">
                  {item}
                </span>
              ))}
            </div>
            <p className="text-gray-400 text-sm mt-3">{product.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Section3;

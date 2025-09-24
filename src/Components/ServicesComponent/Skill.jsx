import React from "react";
import logo1 from '../../assets/Angular.png'
import logo2 from '../../assets/nord-js.png'
import logo3 from '../../assets/React.png'
import logo4 from '../../assets/net.png'
import logo5 from '../../assets/php.webp'
import logo6 from '../../assets/laravel.png'
import logo7 from '../../assets/woo.png'

import logo8 from '../../assets/magento.webp'
import logo9 from '../../assets/shopify.png'
import logo10 from '../../assets/joomla.webp'
import logo11 from '../../assets/wordpress.png'
import logo12 from '../../assets/python.png'

const technologies = [
  { name: "AngularJS", logo: logo1 },
  { name: "Node.js", logo: logo2 },
  { name: "React.js", logo: logo3 },
  { name: ".NET", logo: logo4 },
  { name: "PHP", logo: logo5 },
  { name: "Laravel", logo: logo6 },
  { name: "WooCommerce", logo: logo7},
  { name: "Magento", logo: logo8 },
  { name: "Shopify", logo: logo9},
  { name: "Joomla", logo: logo10},
  { name: "WordPress", logo: logo11},
  { name: "Python", logo: logo12},
];

function Skill() {
  return (
    <div className="h-auto bg-[#010916] flex flex-col items-center p-8">
      <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">Technologies</h1>
      <p className="text-lg md:text-xl font-medium text-white  mb-8">
        Always in lockstep with latest technologies
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-10 pt-4">
        {technologies.map((tech) => (
          <div
            key={tech.name}
            className="bg-white rounded-full px-10 shadow-md p-4 flex items-center justify-center transition transform hover:scale-105"
          >
            <img
              src={tech.logo}
              alt={tech.name}
              className="max-h-12 object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
export default Skill
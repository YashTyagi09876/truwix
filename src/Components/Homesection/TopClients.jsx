import React from 'react';
import Marquee from 'react-fast-marquee';
import Rmrental from '../../assets/rmrental.svg';
import Kisan from '../../assets/Kisankumbh.png';
import Elevate from '../../assets/elevateedge.svg';
import Iskcon from '../../assets/iskcon.svg';
import Glaars from '../../assets/glaars.svg';
import AstroNarad from '../../assets/astronarad.svg';
import Daily from '../../assets/dailygo.svg';
import Lemanda from '../../assets/lamndachocolate.svg';

const TopClient = () => {
  const clients = [
    { id: 1, logo: Rmrental, name: 'Rmrental' },
    { id: 2, logo: Kisan, name: 'Kisan Kumbh' },
    { id: 3, logo: Elevate, name: 'Elevate Edge' },
    { id: 4, logo: Iskcon, name: 'Iskcon' },
    { id: 5, logo: Glaars, name: 'Glaars' },
    { id: 6, logo: AstroNarad, name: 'AstroNarad' },
    { id: 7, logo: Daily, name: 'Daily Go' },
    { id: 8, logo: Lemanda, name: 'Lemanda Chocolate' },
  ];

  return (
    <section className="relative py-10 bg-[#010916] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 animate-fadeIn">
          <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Our Valued Partners
          </span>
        </h2>

        <Marquee 
          direction="left"
          speed={50}
          gradient={false}
          pauseOnHover={true}
          className="py-4"
        >
          {clients.map((client) => (
            <div 
              key={client.id}
              className="relative group transition-all duration-500 mx-4"
              style={{
                perspective: '1000px',
                minWidth: '250px'
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div 
                className="relative bg-gradient-to-br from-[#020c1b] to-[#0a1729] rounded-2xl p-8 shadow-xl border border-slate-800/50 hover:border-blue-400/30 transition-all duration-300 h-full"
                style={{
                  transformStyle: 'preserve-3d',
                }}
              >
                <div className="flex items-center justify-center h-32 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 shine" />
                  <img
                    src={client.logo}
                    alt={client.name}
                    className="w-full h-auto max-h-20 object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-300 grayscale group-hover:grayscale-0"
                  />
                </div>
                <p className="mt-6 text-center text-lg font-medium bg-gradient-to-r from-blue-400 to-purple-300 bg-clip-text text-transparent">
                  {client.name}
                </p>
              </div>
            </div>
          ))}
        </Marquee>
      </div>

    
    </section>
  );
};

export default TopClient;
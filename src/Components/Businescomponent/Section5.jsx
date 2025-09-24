// TopBusinessAdvisors.jsx
import React from 'react';
import { Trophy, BarChart, Zap, Coffee } from 'lucide-react';
 
const TopBusinessAdvisors = () => {
  const advisors = [
    {
      name: " Aarav Mehta – ",
      role: "Business Growth Strategist",
      experience: "16+ years",
      expertise: "Startup Scaling, Market Expansion",
      efficiency: "97%",
      closed: "250+",
      completed: "360+"
    },
    {
      name: " Rohan Iyer",
      role: " International Markets, Localization",
      experience: "12+ years",
      expertise:"Cost Reduction, Profitability",
      efficiency: "98%",
      closed: "340+",
      completed: "450+"
    },
    {
      name: " Neha Sharma ",
      role: "Financial Optimization Specialist",
      experience: "14+ years",
      expertise: " Cost Management, Profit Maximization",
      efficiency: "95%",
      closed: "200+",
      completed: "310+"
    },
  ];
 
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h2 className="text-3xl lg:text-4xl font-bold mb-12 text-center text-white">
      Meet Our Premier Advisors – Your Partners in Success

      </h2>
 
      <div className="mb-12 text-center">
        <p className="text-xl text-gray-400 max-w-4xl mx-auto mb-8 leading-relaxed">
        Our premier team of business advisors brings years of expertise across diverse industries, helping businesses scale, innovate, and thrive. With a proven track record of success, we provide strategic guidance tailored to your unique needs.

        </p>
 
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          <div className="bg-gray-800/30 p-6 rounded-xl border border-gray-700 hover:border-blue-400 transition-all">
            <div className="flex flex-col items-center">
              <Trophy className="w-8 h-8 text-blue-400 mb-3" />
              <div className="text-3xl font-bold text-gray-100">15+</div>
              <div className="text-sm text-gray-400">Industry Awards</div>
            </div>
          </div>
 
          <div className="bg-gray-800/30 p-6 rounded-xl border border-gray-700 hover:border-purple-400 transition-all">
            <div className="flex flex-col items-center">
              <BarChart className="w-8 h-8 text-purple-400 mb-3" />
              <div className="text-3xl font-bold text-gray-100">89%</div>
              <div className="text-sm text-gray-400"> Average Growth Rate.
              </div>
            </div>
          </div>
 
          <div className="bg-gray-800/30 p-6 rounded-xl border border-gray-700 hover:border-blue-400 transition-all">
            <div className="flex flex-col items-center">
              <Zap className="w-8 h-8 text-blue-400 mb-3" />
              <div className="text-3xl font-bold text-gray-100">48h</div>
              <div className="text-sm text-gray-400">Response Time</div>
            </div>
          </div>
 
          <div className="bg-gray-800/30 p-6 rounded-xl border border-gray-700 hover:border-purple-400 transition-all">
            <div className="flex flex-col items-center">
              <Coffee className="w-8 h-8 text-purple-400 mb-3" />
              <div className="text-3xl font-bold text-gray-100">500+</div>
              <div className="text-sm text-gray-400">Strategy Sessions</div>
            </div>
          </div>
        </div>
      </div>
 
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {advisors.map((advisor, index) => (
          <div key={index} className="bg-gray-900 rounded-xl p-6 border border-gray-800 hover:border-blue-400 transition-all group">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-2xl font-bold text-gray-100">
                {advisor.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-100">{advisor.name}</h3>
                <p className="text-blue-400 text-sm">{advisor.role}</p>
              </div>
            </div>
 
            <div className="space-y-3 text-gray-300 mb-6">
              <div className="flex justify-between items-center bg-gray-800/50 p-3 rounded-lg">
                <span>Experience</span>
                <span className="font-semibold text-blue-400">{advisor.experience}</span>
              </div>
              <div className="bg-gray-800/50 p-3 rounded-lg">
                <p className="text-sm text-gray-400">Expertise</p>
                <p className="font-semibold text-purple-400">{advisor.expertise}</p>
              </div>
            </div>
 
            {/* Project Metrics */}
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-green-900/20 p-3 rounded-lg border border-green-800/50">
                <p className="text-2xl font-bold text-green-400">{advisor.efficiency}</p>
                <p className="text-xs text-green-300 uppercase tracking-wider">Efficiency</p>
              </div>
              <div className="bg-blue-900/20 p-3 rounded-lg border border-blue-800/50">
                <p className="text-2xl font-bold text-blue-400">{advisor.closed}</p>
                <p className="text-xs text-blue-300 uppercase tracking-wider">Closed</p>
              </div>
              <div className="bg-purple-900/20 p-3 rounded-lg border border-purple-800/50">
                <p className="text-2xl font-bold text-purple-400">{advisor.completed}</p>
                <p className="text-xs text-purple-300 uppercase tracking-wider">Completed</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
 
export default TopBusinessAdvisors;
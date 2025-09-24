import React from 'react';
import { CheckCircle, Users, Handshake, Rocket, Calendar, Coins, ArrowRight, Smile } from 'lucide-react';
 
const ProjectJourney = () => {
    const steps = [
        {
            title: "Discovery Phase",
            status: "Talks Started",
            icon: <Handshake size={24} />,
            participants: ["Marketing Team", "Client", "Pre-Sales"],
            financial: "0% Commission",
            description: "Initial discussions and needs assessment to align business objectives with our capabilities",
            closureType: "Initial Talks Started",
            progress: 25,
            timeline: "1-2 Weeks",
            deliverables: ["Requirement Doc", "Feasibility Report", "Initial Proposal"]
        },
        {
            title: "Advisor Integration",
            status: "BA/BDM Engaged",
            icon: <Users size={24} />,
            participants: ["Lead BA", "BDM", "Legal Team"],
            financial: "15% Advance Received",
            description: "Contract finalization and resource mapping with defined success metrics",
            closureType: "BA/BDM Onboarding",
            progress: 50,
            timeline: "3-5 Days",
            deliverables: ["SOW", "Project Charter", "Team Roster"]
        },
        {
            title: "Execution Phase",
            status: "Development Active",
            icon: <Rocket size={24} />,
            participants: ["Dev Team", "QA", "BA"],
            financial: "2.5% Monthly Commission",
            description: "Agile development sprints with bi-weekly client demonstrations",
            closureType: "Development Started",
            progress: 100,
            timeline: "Ongoing",
            deliverables: ["MVP", "UAT", "Final Delivery"]
        }
    ];
 
    return (
        <div className="max-w-6xl mx-auto px-4 py-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-12 text-center text-white">
                Project Lifecycle Journey
            </h2>
 
            <div className="mb-16 text-center">
                <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8 leading-relaxed">
                Transforming Ideas into Success with Our Proven 3-Phase Engagement Model for Seamless Execution and Tangible Results.
                </p>
 
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-gray-800/30 p-6 rounded-xl border border-gray-700 hover:border-blue-400 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-green-900/20 rounded-lg text-green-400">
                                <CheckCircle size={24} />
                            </div>
                            <div className="text-left">
                                <div className="text-3xl font-bold text-gray-100">98%</div>
                                <span className="text-sm text-gray-400">Success Rate</span>
                            </div>
                        </div>
                        <p className="text-xs text-gray-500 text-left"> Ensuring excellence across all initiated projects.
                        </p>
                    </div>
 
                    <div className="bg-gray-800/30 p-6 rounded-xl border border-gray-700 hover:border-purple-400 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-blue-900/20 rounded-lg text-blue-400">
                                <Users size={24} />
                            </div>
                            <div className="text-left">
                                <div className="text-3xl font-bold text-gray-100">48h</div>
                                <span className="text-sm text-gray-400">Rapid Onboarding</span>
                            </div>
                        </div>
                        <p className="text-xs text-gray-500 text-left"> Accelerating execution from agreement to implementation.</p>
                    </div>
 
                    <div className="bg-gray-800/30 p-6 rounded-xl border border-gray-700 hover:border-blue-400 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-purple-900/20 rounded-lg text-purple-400">
                                <Rocket size={24} />
                            </div>
                            
                            <div className="text-left">
                                <div className="text-3xl font-bold text-gray-100">
                                +</div>
                                <span className="text-sm text-gray-400">650+ Successful Projects
                                </span>
                            </div>
                        </div>
                        <p className="text-xs text-gray-500 text-left">Since company foundation</p>
                    </div>
 
                    <div className="bg-gray-800/30 p-6 rounded-xl border border-gray-700 hover:border-purple-400 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-pink-900/20 rounded-lg text-pink-400">
                                <Smile size={24} />
                            </div>
                            <div className="text-left">
                                <div className="text-3xl font-bold text-gray-100">94%</div>
                                <span className="text-sm text-gray-400">Client Satisfaction</span>
                            </div>
                        </div>
                        <p className="text-xs text-gray-500 text-left"> Building lasting partnerships with trust and results.
                        </p>
                    </div>
                </div>
            </div>
 
            <div className="relative">
                {/* Animated timeline line */}
                <div className="hidden md:block absolute left-1/2 top-0 w-1 h-full bg-gradient-to-b from-blue-500/30 to-purple-500/30 transform -translate-x-1/2">
                    <div className="absolute inset-0 bg-gradient-to-b from-blue-500 to-purple-500 w-full h-full animate-pulse"></div>
                </div>
 
                <div className="grid md:grid-cols-3 gap-8">
                    {steps.map((step, index) => (
                        <div
                            key={index}
                            className="relative group transform hover:-translate-y-2 transition-all duration-300"
                        >
 
 
                            {/* Glowing dot */}
                            <div className="hidden md:block absolute top-6 left-1/2 w-5 h-5 bg-blue-500 rounded-full transform -translate-x-1/2 -translate-y-1/2 z-10 ring-4 ring-blue-500/20 animate-pulse"></div>
 
                            <div className="h-full bg-gray-900 rounded-xl p-6 border border-gray-800 hover:border-blue-400 transition-all shadow-2xl shadow-blue-900/10">
                                {/* Phase header */}
                                <div className="flex items-center gap-3 mb-4 relative">
                                    <div className="p-2 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg text-gray-100">
                                        {step.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-semibold text-gray-100">{step.title}</h3>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="text-sm text-blue-400">{step.closureType}</span>
                                            <span className="text-xs text-gray-500">•</span>
                                            <span className="text-xs text-gray-400 flex items-center gap-1">
                                                <Calendar size={14} />
                                                {step.timeline}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="absolute top-0 right-0 bg-green-900/50 text-green-400 px-2 py-1 rounded-bl-xl text-xs flex items-center gap-1">
                                        <CheckCircle size={14} />
                                        Phase {index + 1}
                                    </div>
                                </div>
 
                                {/* Progress bar */}
                                <div className="mb-6">
                                    <div className="flex justify-between text-xs text-gray-400 mb-2">
                                        <span>Phase Progress</span>
                                        <span>{step.progress}%</span>
                                    </div>
                                    <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full transition-all duration-1000 ${index === 0 ? 'bg-blue-500' : index === 1 ? 'bg-purple-500' : 'bg-green-500'}`}
                                            style={{ width: `${step.progress}%` }}
                                        ></div>
                                    </div>
                                </div>
 
                                {/* Content sections */}
                                <div className="space-y-4 text-gray-300">
                                    {/* Participants with avatars */}
                                    <div className="bg-gray-800/30 p-4 rounded-lg">
                                        <h4 className="text-sm font-semibold text-blue-400 mb-3 flex items-center gap-2">
                                            <Users size={16} />
                                            Key Participants
                                        </h4>
                                        <div className="flex flex-wrap gap-3">
                                            {step.participants.map((p, i) => (
                                                <div key={i} className="relative group">
                                                    <div className="px-3 py-1.5 text-xs bg-gray-700/50 rounded-full flex items-center gap-2">
                                                        <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                                                        {p}
                                                    </div>
 
                                                </div>
                                            ))}
                                        </div>
                                    </div>
 
                                    {/* Financials with coins */}
                                    <div className="bg-gray-800/30 p-4 rounded-lg">
                                        <h4 className="text-sm font-semibold text-purple-400 mb-3 flex items-center gap-2">
                                            <Coins size={16} />
                                            Financial Overview
                                        </h4>
                                        <div className="space-y-2">
                                            <div className="flex justify-between items-center">
                                                <span>Advance Received</span>
                                                <span className="font-medium text-blue-400">
                                                    {index >= 1 ? "15%" : "0%"}
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span>Monthly Commission</span>
                                                <span className="font-medium text-purple-400">
                                                    {index >= 2 ? "2.5%" : "0%"}
                                                </span>
                                            </div>
                                            {index === 2 && (
                                                <div className="pt-2 mt-2 border-t border-gray-700">
                                                    <p className="text-xs text-green-400 flex items-center gap-1">
                                                        <ArrowRight size={12} />
                                                        Revenue sharing active after MVP delivery
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
 
                                    {/* Deliverables */}
                                    <div className="bg-gray-800/30 p-4 rounded-lg">
                                        <h4 className="text-sm font-semibold text-green-400 mb-3 flex items-center gap-2">
                                            <CheckCircle size={16} />
                                            Key Deliverables
                                        </h4>
                                        <ul className="space-y-2">
                                            {step.deliverables.map((d, i) => (
                                                <li key={i} className="flex items-center gap-2 text-sm">
                                                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                                                    {d}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
 
                                {/* Final phase marker */}
                                {index === steps.length - 1 && (
                                    <div className="mt-4 pt-4 border-t border-gray-800">
                                        <div className="flex items-center gap-2 text-green-400 animate-pulse">
                                            <Rocket size={18} />
                                            <span className="text-sm">Business Operational - Revenue Generation Active</span>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
 
export default ProjectJourney;
import { useState, useEffect } from "react";
import { FaCircle, FaStar } from "react-icons/fa";

const testimonials = [
    {
        name: "Sarah Johnson",
        position: "CTO",
        company: "Tech Innovators Inc.",
        text: "Working with Truwix has been a transformative experience for our organization. Their team's technical expertise and attention to detail helped us launch our flagship product three months ahead of schedule. The seamless communication and agile development process ensured we were always aligned with project milestones.",
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        rating: 5,
        projectType: "Mobile App Development",
        duration: "8 Months",
    },
    {
        name: "Michael Chen",
        position: "Product Manager",
        company: "Global FinTech Solutions",
        text: "The platform developed by Truwix has increased our operational efficiency by 40%. Their innovative approach to complex financial systems integration was remarkable. Post-launch support and maintenance have been exceptional, with quick response times to any issues.",
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        rating: 4.5,
        projectType: "Enterprise Software",
        duration: "12 Months",
    },
    {
        name: "Emma Williams",
        position: "CEO",
        company: "HealthCare Plus",
        text: "From initial concept to final deployment, Truwix demonstrated unparalleled professionalism. Their healthcare domain expertise helped us navigate strict compliance requirements while delivering an intuitive patient portal. The system has already improved patient engagement by 65%.",
        image: "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        rating: 5,
        projectType: "Healthcare Platform",
        duration: "10 Months",
    },
    {
        name: "Raj Patel",
        position: "Director of Operations",
        company: "EduTech Global",
        text: "Truwix's e-learning solution has enabled us to scale to 1 million active users. Their team implemented advanced features like AI-based recommendations and real-time analytics with precision. The agile methodology allowed for smooth iterations based on user feedback.",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        rating: 4.8,
        projectType: "E-Learning Platform",
        duration: "14 Months",
    },
];


export default function TestimonialCarousel() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        if (!isHovered) {
            const interval = setInterval(() => {
                setIsAnimating(true);
                setTimeout(() => {
                    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
                    setIsAnimating(false);
                }, 500);
            }, 3000);
            return () => clearInterval(interval);
        }
    }, [isHovered]);

    return (
        <div className="relative w-full bg-[#010916] py-24 px-4 sm:px-6 min-h-[600px] flex items-center">
            <div className="max-w-7xl mx-auto w-full">
                {/* Enhanced Header */}
                <div className="text-center mb-20 space-y-4">
                    <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                        Testimonials from Our Clients
                    </h2>
                    <p className="mt-4 text-gray-400 max-w-3xl mx-auto text-lg">
                        Trusted by industry leaders across sectors, delivering measurable results through innovative solutions
                    </p>
                </div>

                {/* Enhanced Carousel Container */}
                <div
                    className="relative group"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >
                    <div className="absolute -inset-1 bg-gradient-to-r from-blue-600/30 to-purple-600/30 rounded-3xl blur-lg group-hover:blur-xl transition-all duration-300"></div>

                    <div className="relative border border-gray-800 bg-[#010916] rounded-3xl p-10 shadow-2xl shadow-blue-900/20 min-h-[500px]">
                        <div className={`transition-opacity duration-500 ${isAnimating ? "opacity-0" : "opacity-100"} h-full`}>
                            <div className="flex flex-col lg:flex-row items-center gap-12 h-full">
                                {/* Client Image Section */}
                                <div className="relative flex-shrink-0 w-full lg:w-1/3">
                                    {/* <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl blur-lg animate-pulse"></div> */}
                                    <img
                                        src={testimonials[currentIndex].image}
                                        alt={testimonials[currentIndex].name}
                                        className="w-48 h-48 lg:w-80 lg:h-80 rounded-2xl object-cover border-4 border-[#010916] z-10 relative hover:rotate-1 transition-transform duration-300"
                                    />
                                    <div className="mt-6 text-center lg:text-left">
                                        <div className="flex justify-center lg:justify-start items-center gap-2">
                                            {[...Array(5)].map((_, i) => (
                                                <FaStar
                                                    key={i}
                                                    className={`w-5 h-5 ${i < Math.floor(testimonials[currentIndex].rating)
                                                            ? "text-yellow-400"
                                                            : "text-gray-700"
                                                        }`}
                                                />
                                            ))}
                                            <span className="text-gray-400 ml-2">
                                                ({testimonials[currentIndex].rating})
                                            </span>
                                        </div>
                                        <p className="mt-2 text-sm text-gray-500">
                                            Project Duration: {testimonials[currentIndex].duration}
                                        </p>
                                    </div>
                                </div>

                                {/* Enhanced Testimonial Content */}
                                <div className="flex-1 space-y-8 lg:pr-8">
                                    <div className="bg-gray-900/50 p-6 rounded-xl">
                                        <p className="text-xl leading-relaxed text-gray-300 italic">
                                            "{testimonials[currentIndex].text}"
                                        </p>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="flex items-center gap-4">
                                            <div>
                                                <h3 className="text-2xl font-bold text-blue-400">
                                                    {testimonials[currentIndex].name}
                                                </h3>
                                                <p className="text-gray-400 text-lg">
                                                    {testimonials[currentIndex].position}
                                                </p>
                                            </div>
                                            <span className="bg-purple-600/20 text-purple-400 px-4 py-2 rounded-full text-sm">
                                                {testimonials[currentIndex].projectType}
                                            </span>
                                        </div>
                                        <p className="text-gray-500 border-l-4 border-blue-600 pl-4">
                                            {testimonials[currentIndex].company}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Enhanced Indicators */}
                            <div className="flex justify-center mt-12 space-x-4">
                                {testimonials.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setCurrentIndex(index)}
                                        className={`p-2 rounded-full transition-all ${index === currentIndex
                                                ? "bg-blue-600 scale-125"
                                                : "bg-gray-800 hover:bg-gray-700"
                                            }`}
                                    >
                                        <FaCircle className="w-3 h-3 text-white" />
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Enhanced Decorative Elements */}
                <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                    <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-purple-600/20 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl animate-pulse"></div>
                </div>
            </div>
        </div>
    );
}
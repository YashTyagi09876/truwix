import { useState, useEffect, useRef } from "react";
import { IoClose } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";

const PopUp = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [captcha, setCaptcha] = useState({ question: "", answer: "" });
    const popupRef = useRef(null);
    const navigate = useNavigate();

    // Generate random CAPTCHA
    const generateCaptcha = () => {
        const num1 = Math.floor(Math.random() * 10) + 1; // Avoid 0
        const num2 = Math.floor(Math.random() * 10) + 1; // Avoid 0
        const operators = ['+', '-', '*'];
        const operator = operators[Math.floor(Math.random() * operators.length)];

        let answer;
        switch (operator) {
            case '+': answer = num1 + num2; break;
            case '-': answer = num1 - num2; break;
            case '*': answer = num1 * num2; break;
            default: answer = num1 + num2;
        }

        setCaptcha({
            question: `What is ${num1} ${operator} ${num2}?`,
            answer: answer.toString()
        });
    };

    useEffect(() => {
        setIsOpen(true);
        generateCaptcha();

        const handleClickOutside = (event) => {
            if (popupRef.current && !popupRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        projectDescription: "",
        contactNumber: "",
        captcha: ""
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        // Prevent numbers in fullName field
        if (name === "fullName" && /\d/.test(value)) return;
        // Limit phone number to 10 digits
        if (name === "contactNumber" && (value.length > 10 || !/^\d*$/.test(value))) return;
        
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const validateForm = () => {
        toast.dismiss();
        const errors = [];
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!formData.fullName.trim()) {
            errors.push("Full name is required");
        } else if (formData.fullName.trim().length < 3) {
            errors.push("Full name should be at least 3 characters");
        }
        
        if (!formData.email) {
            errors.push("Email is required");
        } else if (!emailRegex.test(formData.email)) {
            errors.push("Please enter a valid email address");
        }

        if (!formData.contactNumber) {
            errors.push("Phone number is required");
        } else if (formData.contactNumber.length !== 10) {
            errors.push("Phone number must be 10 digits");
        }

        if (!formData.captcha) {
            errors.push("CAPTCHA answer is required");
        } else if (formData.captcha !== captcha.answer) {
            errors.push("Incorrect CAPTCHA answer");
        }

        if (errors.length > 0) {
            errors.forEach(error => toast.error(error, { autoClose: 5000 }));
            return false;
        }
        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        setIsSubmitting(true);
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            toast.success("Form submitted successfully!", { autoClose: 3000 });
            generateCaptcha();
            setFormData({
                fullName: "",
                email: "",
                projectDescription: "",
                contactNumber: "",
                captcha: ""
            });
            navigate('/thankyou-page');
        } catch (error) {
            toast.error("Submission failed. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-[1000] p-4">
            <div 
                ref={popupRef} 
                className="bg-white rounded-xl shadow-2xl max-h-[95vh] sm:max-h-none sm:h-auto max-w-2xl w-full flex flex-col sm:flex-row relative"
            >
                <button
                    onClick={() => setIsOpen(false)}
                    className="absolute right-2 top-2 sm:-top-3 sm:-right-3 bg-white rounded-full p-1 shadow-lg hover:scale-105 transition-transform z-[1000]"
                    aria-label="Close popup"
                >
                    <IoClose size={28} className="text-gray-600 hover:text-gray-800" />
                </button>

                {/* Left Section */}
                <div className="sm:w-1/2 bg-gradient-to-br from-green-50 to-green-100 p-6 sm:rounded-l-xl">
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">Wait! Get Free Expert Consultation 🚀</h2>
                    <div className="space-y-4 mb-6">
                        {["Custom Development Plan", "Budget Estimation", "Time-to-Market Analysis"].map((item, index) => (
                            <div key={index} className="flex items-center bg-white p-3 rounded-lg shadow-sm">
                                <span className="text-green-600 mr-3 text-xl">✓</span>
                                <span className="text-gray-700 text-sm sm:text-base">{item}</span>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-center">
                        <img
                            src="/avatar.png"
                            alt="Expert"
                            className="w-16 h-16 sm:w-24 sm:h-24 rounded-full border-4 border-white shadow-lg"
                            loading="lazy"
                        />
                    </div>
                </div>

                {/* Right Section */}
                <div className="sm:w-1/2 p-4 sm:p-6">
                    <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
                        <div>
                            <input
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleChange}
                                placeholder="Full Name *"
                                className="w-full p-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm sm:text-base"
                                aria-label="Full Name"
                            />
                        </div>

                        <div>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Email Address *"
                                className="w-full p-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm sm:text-base"
                                aria-label="Email Address"
                            />
                        </div>

                        <div>
                            <textarea
                                name="projectDescription"
                                value={formData.projectDescription}
                                onChange={handleChange}
                                placeholder="Project Details *"
                                rows="3"
                                className="w-full p-3 rounded-lg resize-none border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm sm:text-base"
                                aria-label="Project Details"
                            />
                        </div>

                        <div className="flex items-center bg-gray-50 p-3 rounded-lg border border-gray-200 focus-within:ring-2 focus-within:ring-blue-500">
                            <span className="text-gray-500 mr-2 text-sm sm:text-base">+91</span>
                            <input
                                type="tel"
                                name="contactNumber"
                                value={formData.contactNumber}
                                onChange={handleChange}
                                placeholder="Contact Number *"
                                maxLength="10"
                                className="w-full bg-transparent outline-none text-sm sm:text-base"
                                aria-label="Contact Number"
                            />
                        </div>

                        <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                            <div className="flex items-center justify-between mb-2">
                                <span className="font-medium text-sm sm:text-base">{captcha.question}</span>
                                <button
                                    type="button"
                                    onClick={generateCaptcha}
                                    className="text-blue-600 hover:text-blue-800 text-xs sm:text-sm focus:outline-none"
                                    aria-label="Refresh CAPTCHA"
                                >
                                    Refresh ↻
                                </button>
                            </div>
                            <input
                                type="text"
                                name="captcha"
                                value={formData.captcha}
                                onChange={handleChange}
                                placeholder="Enter answer *"
                                className="w-full p-2 rounded border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm sm:text-base"
                                aria-label="CAPTCHA Answer"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className={`w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold p-3 rounded-lg transition-all text-sm sm:text-base ${
                                isSubmitting ? "opacity-70 cursor-not-allowed" : ""
                            }`}
                            aria-label="Submit form"
                        >
                            {isSubmitting ? (
                                <span className="flex items-center justify-center">
                                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Submitting...
                                </span>
                            ) : (
                                "Get Free Consultation"
                            )}
                        </button>
                    </form>
                </div>
            </div>
            <ToastContainer position="top-right" autoClose={5000} />
        </div>
    );
};

export default PopUp;
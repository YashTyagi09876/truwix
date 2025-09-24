import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import Logo from "../assets/truwixLogo.svg";
import { jwtDecode } from "jwt-decode";
import { BUSINESS_ADVISOR } from "../Utils/enum";
import axios from "axios";
const backend = import.meta.env.VITE_BACKEND;

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [businessAdvisor, setBusinessAdvisor] = useState(false);
  const [advisorDetails, setAdvisorDetails] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = JSON.parse(localStorage.getItem("token"));
    if (token) {
      const decoded = jwtDecode(token);
      if (decoded.role === BUSINESS_ADVISOR) {
        setBusinessAdvisor(true);
        getBusinessAdvisor(decoded.userId);
      }
    }
    window.scrollTo(0, 0);
  }, []);

  async function getBusinessAdvisor(id) {
    try {
      setLoading(true);
      const response = await axios.get(`${backend}/business_advisor/${id}`);
      if (response.data.status === "Success") {
        setAdvisorDetails(response.data.data.business_advisor);
        setLoading(false);
      }
    } catch (error) {
      console.log("Error while getting details about business advisor", error);
      setLoading(false);
    }
  }

  return (
    <>
      <div className="w-[90%] relative mx-auto flex flex-col bg-gradient-to-b from-[#0e0811] to-[#1e213d] rounded-2xl">
        <div className="w-full h-auto flex justify-between items-center p-4 rounded-2xl xl:px-8 relative z-50">
          {/* Logo */}
          <Link to="/">
            <img src={Logo} alt="Truwix Logo" className="w-36" />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex w-auto h-auto gap-6 md:gap-8 text-white xl:text-lg">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            {/* <Link to="/Termcondition"><span>Solutions</span></Link>
            <Link to="/business"><span>Case Studies</span> </Link>
            <Link to="/career">Career</Link> */}
            <Link to="/services">Services</Link>
            <Link to="/Career">Career</Link>
            <Link to="/business-advisor">Business Advisor</Link>
          </div>

          {businessAdvisor ? (
            <div className="relative group">
              {/* Profile circle with initials */}
              <button className="hidden lg:flex items-center justify-center w-10 h-10 rounded-full bg-[#E1BBFB] text-[#010916] font-semibold cursor-pointer">
                {advisorDetails.firstName?.charAt(0).toUpperCase()}
                {advisorDetails.lastName?.charAt(0).toUpperCase()}
              </button>

              {/* Dropdown menu (hidden by default) */}
              <div className="absolute right-0 mt-0 w-48 bg-white rounded-md shadow-lg py-1 z-50 hidden group-hover:block">
                <div className="px-4 py-2 text-sm text-gray-700 border-b">
                  {advisorDetails.firstName + " " + advisorDetails.lastName}
                </div>
                <Link
                  to="/profile"
                  className="block px-4 py-2 text-sm cursor-pointer  text-gray-700 hover:bg-gray-100"
                  onClick={() => setIsOpen(false)}
                >
                  My Profile
                </Link>
                <button
                  onClick={() => {
                    // Handle sign out logic here
                    localStorage.removeItem("token");
                    setBusinessAdvisor(null);
                    setIsOpen(false);
                  }}
                  className="block w-full cursor-pointer  text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Sign Out
                </button>
              </div>
            </div>
          ) : (
            <Link to="/contact1" className="hidden lg:block">
              <button className="px-5 py-1.5 bg-[#010916] cursor-pointer border font-semibold border-[#E1BBFB] rounded-3xl text-white xl:px-8 xl:text-lg">
                Contact Us
              </button>
            </Link>
          )}

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white text-2xl"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-[#0e0811] flex flex-col items-center md:gap-6  gap-10 py-6 text-white transition-all">
            <Link to="/" onClick={() => setIsOpen(false)}>
              Home
            </Link>
            <Link to="/about" onClick={() => setIsOpen(false)}>
              About
            </Link>
            {/* <Link to="/solutions" onClick={() => setIsOpen(false)}>Solutions</Link>
            <Link to="/business" onClick={() => setIsOpen(false)}>Case Studies</Link>
            <Link to="/career" onClick={() => setIsOpen(false)}>Career</Link> */}
            <Link to="/services" onClick={() => setIsOpen(false)}>
              Services
            </Link>
            <Link to="/Career" onClick={() => setIsOpen(false)}>
            Career
            </Link>
            <Link to="/business-advisor" onClick={() => setIsOpen(false)}>
              Business Advisor
            </Link>

            <Link to="/contact1" onClick={() => setIsOpen(false)}>
              <button className="px-5 py-2 bg-[#E1BBFB] text-black rounded-3xl">
                Contact Us
              </button>
            </Link>
          </div>
        )}

        {/* Bottom Gradient */}
        <div className="h-5 bg-gradient-to-r from-[#124fff] via-[#fdfefe] to-[#2e85ff] rounded-b-full absolute w-full -bottom-1 -z-10"></div>
      </div>
    </>
  );
};

export default Navbar;

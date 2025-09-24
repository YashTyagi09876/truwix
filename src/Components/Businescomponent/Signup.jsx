import React, { useEffect, useState } from 'react';
import { GoArrowUpRight } from 'react-icons/go';
import { toast } from 'react-toastify';
import Navbar from '../Navbar';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import LoadingSpinner from '../../Utils/LoadingSpinner';

const backend = import.meta.env.VITE_BACKEND;

function Signup() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    password: '',
  });
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [userId, setUserId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    toast.dismiss();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    toast.dismiss();
    const nameRegex = /^[A-Za-z\s]+$/;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const phoneRegex = /^[0-9]{10}$/;

    if (!formData.firstName.trim()) {
      toast.error('First Name is required');
      return false;
    }
    if (!nameRegex.test(formData.firstName)) {
      toast.error('First Name must contain only letters and spaces');
      return false;
    }

    if (!formData.lastName.trim()) {
      toast.error('Last Name is required');
      return false;
    }
    if (!nameRegex.test(formData.lastName)) {
      toast.error('Last Name must contain only letters and spaces');
      return false;
    }

    if (!formData.email.trim()) {
      toast.error('Email is required');
      return false;
    }
    if (!emailRegex.test(formData.email)) {
      toast.error('Invalid email format');
      return false;
    }

    if (!formData.phoneNumber.trim()) {
      toast.error('Phone number is required');
      return false;
    }
    if (!phoneRegex.test(formData.phoneNumber)) {
      toast.error('Enter a valid 10-digit phone number');
      return false;
    }

    if (!formData.password.trim()) {
      toast.error('Password is required');
      return false;
    }
    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return false;
    }

    return true;
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const response = await axios.post(`${backend}/user/new`, {
        user: {
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          password: formData.password,
          otp: "", 
          otpExpiry: "", 
        }
      });
      
      if (response.data.status === 'Success') {
        setUserId(response.data.data.user._id);
        toast.dismiss();
        toast.success('OTP sent to your email!');
        setOtpSent(true);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.data?.message || 'Something went wrong! Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (!otp) {
      toast.error('Please enter OTP');
      return;
    }
    setLoading(true);
    try {
      const response = await axios.post(`${backend}/user/verify`, {
        email: formData.email,
        otp
      });
      
      if (response.data.status === 'Success') {
        toast.dismiss();
        toast.success('OTP verified successfully!');
        setOtpVerified(true);
        
        // Now complete the signup process
        const loginResponse = await axios.post(`${backend}/business_advisor/signup`, formData);
        
        if (loginResponse.data.status === 'Success') {
          const token = loginResponse.data.data.business_advisor.token;
          localStorage.setItem('token', JSON.stringify(token));
          toast.dismiss();
          toast.success('Signup successful! Redirecting...');
          navigate('/profile');
          setFormData({
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
            password: '',
          });
        }
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.data?.message || 'Invalid OTP or something went wrong!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {loading && <LoadingSpinner />}
      <div className="pt-6 relative z-50 w-full bg-[#010916]">
        <Navbar />
      </div>
      <div className="w-full flex flex-col justify-center items-center md:py-10 min-h-screen py-10 bg-[#010916] px-4">
        <div className="w-full max-w-[500px] bg-gray-900 rounded-2xl border border-gray-800 p-6 md:p-8 shadow-2xl shadow-blue-900/10">
          <h1 className="text-3xl md:text-4xl font-bold text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-6">
            Sign Up as Business Advisor
          </h1>

          <form onSubmit={otpSent ? handleVerifyOtp : handleSendOtp} className="space-y-6">
            {!otpSent ? (
              <>
                {/* Name Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">First Name</label>
                    <input
                      type="text"
                      name="firstName"
                      placeholder="Enter your first name"
                      value={formData.firstName}
                      onChange={handleChange}
                      className="w-full p-3 rounded-lg bg-gray-800 text-white placeholder-gray-500 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Last Name</label>
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Enter your last name"
                      value={formData.lastName}
                      onChange={handleChange}
                      className="w-full p-3 rounded-lg bg-gray-800 text-white placeholder-gray-500 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Email Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full p-3 rounded-lg bg-gray-800 text-white placeholder-gray-500 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                {/* Phone Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Phone Number</label>
                  <input
                    type="text"
                    name="phoneNumber"
                    placeholder="Enter your mobile number"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    className="w-full p-3 rounded-lg bg-gray-800 text-white placeholder-gray-500 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                {/* Password Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
                  <input
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full p-3 rounded-lg bg-gray-800 text-white placeholder-gray-500 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              </>
            ) : (
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Enter OTP</label>
                <input
                  type="text"
                  name="otp"
                  placeholder="Enter OTP sent to your email"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full p-3 rounded-lg bg-gray-800 text-white placeholder-gray-500 focus:ring-blue-500 focus:outline-none"
                />
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full flex items-center cursor-pointer justify-center gap-2 bg-gradient-to-br from-blue-600 to-purple-600 text-white font-semibold py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300"
            >
              {otpSent ? 'Verify OTP' : 'Send OTP'} <GoArrowUpRight size={18} />
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default Signup;
import { useEffect, useState } from 'react';
import { GoArrowUpRight } from 'react-icons/go';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import Navbar from '../Navbar';
import LoadingSpinner from '../../Utils/LoadingSpinner';


const backend = import.meta.env.VITE_BACKEND;

function Signin() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    window.scrollTo(0, 0);
    toast.dismiss(); // Clear any previous toasts on page load
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    toast.dismiss()
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!formData.email.trim()) {
      toast.error('Email is required');
      return false;
    }
    if (!emailRegex.test(formData.email)) {
      toast.error('Invalid email format');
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

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;
    setLoading(true)

    try {
      const response = await axios.post(`${backend}/business_advisor/login`, formData);

      if (response.data.status === 'Success') {
        const token = response.data.data.business_advisor.token
        localStorage.setItem('token', JSON.stringify(token));
        setLoading(false)
        toast.success('Login successful !');
        navigate('/profile')
        setFormData({ email: '', password: '' });
      }
    } catch (error) {
      console.log(error)
      setLoading(false)
      toast.error(error.response?.data?.data?.message || 'Login failed! Please try again.');
    }
  };

  return (
    <>
      {
        loading && <LoadingSpinner />
      }
      <div className="pt-6 relative z-50 w-full bg-[#010916]">
        <Navbar />
      </div>
      <div className="w-full flex flex-col justify-center items-center md:pt-10 min-h-screen bg-[#010916] px-4">
        {/* Main Container */}
        <div className="w-full max-w-[500px] bg-gray-900 rounded-2xl border border-gray-800 p-6 md:p-8 shadow-2xl shadow-blue-900/10">
          {/* Heading */}
          <h1 className="text-3xl md:text-4xl font-bold text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-6">
            Sign In as Business Advisor
          </h1>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-gray-800 text-white placeholder-gray-500 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Password
              </label>
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-gray-800 text-white placeholder-gray-500 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full flex items-center cursor-pointer justify-center gap-2 bg-gradient-to-br from-blue-600 to-purple-600 text-white font-semibold py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300"
            >
              Login <GoArrowUpRight size={18} />
            </button>

            {/* Additional Links */}
            <div className="flex flex-col md:flex-row justify-between gap-4 mt-4">
              <Link
                to="/business-advisor-forgot-password"
                className="text-sm text-gray-400 hover:text-blue-400 text-center"
              >
                Forgot your password?
              </Link>
              <Link
                to="/business-advisor-signup"
                className="text-sm text-gray-400 hover:text-purple-400 text-center"
              >
                Create a new account
              </Link>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default Signin;

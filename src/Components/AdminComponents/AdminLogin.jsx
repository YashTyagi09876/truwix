import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { GoArrowUpRight } from 'react-icons/go';
import LoadingSpinner from '../../Utils/LoadingSpinner';
import Navbar from '../Navbar';

const backend = import.meta.env.VITE_BACKEND;

function AdminLogin() {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const validate = () => {
        toast.dismiss()
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        let isValid = true;

        if (!formData.email.trim()) {
            toast.error('Email is required');
            isValid = false;
        } else if (!emailRegex.test(formData.email)) {
            toast.error('Invalid email format');
            isValid = false;
        }

        if (!formData.password.trim()) {
            toast.error('Password is required');
            isValid = false;
        } else if (formData.password.length < 6) {
            toast.error('Password must be at least 6 characters');
            isValid = false;
        }

        return isValid;
    };

    const adminLogin = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        try {
            setLoading(true);
            const response = await axios.post(`${backend}/admin/login`, formData);
            if (response.data.status === 'Success') {
                const token = response.data.data.admin.token;
                localStorage.setItem('token', JSON.stringify(token));
                toast.success('Login Successful');
                navigate('/admin-dashboard');
                setFormData({ email: '', password: '' });
            }
        } catch (error) {
            console.error(error);
            toast.error(error.response?.data?.data?.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="pt-6 relative z-50 w-full bg-[#010916]">
                <Navbar />
            </div>
            <div className="w-full flex flex-col justify-center items-center md:pt-10 min-h-screen bg-[#010916] px-4">
                {/* Main Container */}
                <div className="w-full max-w-[500px] bg-gray-900 rounded-2xl border border-gray-800 p-6 md:p-8 shadow-2xl shadow-blue-900/10">
                    {/* Heading */}
                    <h1 className="text-3xl md:text-4xl font-bold text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-6">
                        Admin Login
                    </h1>

                    {/* Form */}
                    <form onSubmit={adminLogin} className="space-y-6">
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
                                className="w-full p-3 rounded-lg bg-gray-800 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                                className="w-full p-3 rounded-lg bg-gray-800 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="w-full flex items-center justify-center gap-2 bg-gradient-to-br from-blue-600 to-purple-600 text-white font-semibold py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300"
                            disabled={loading}
                        >
                            {loading ? 'Logging in...' : 'Login'} <GoArrowUpRight size={18} />
                        </button>
                    </form>
                </div>
            </div>
            {loading && <LoadingSpinner />}
        </>
    );
}

export default AdminLogin;

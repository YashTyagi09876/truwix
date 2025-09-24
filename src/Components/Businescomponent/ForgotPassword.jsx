import { useEffect, useState } from 'react';
import { GoArrowUpRight } from 'react-icons/go';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import Navbar from '../Navbar';
import LoadingSpinner from '../../Utils/LoadingSpinner';

const backend = import.meta.env.VITE_BACKEND;

function ForgotPassword() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        email: '',
        otp: '',
        newPassword: '',
        confirmPassword: ''
    });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        window.scrollTo(0, 0);
        toast.dismiss();
    }, []);

    const validateEmail = () => {
        toast.dismiss();
        if (!formData.email.trim()) {
            toast.error("Email is required.");
            return false;
        }
        if (!/\S+@\S+\.\S+/.test(formData.email)) {
            toast.error("Invalid email format.");
            return false;
        }
        return true;
    };

    const validateOtp = () => {
        if (!formData.otp.trim() || formData.otp.length !== 6) {
            toast.error("Please enter a valid 6-digit OTP.");
            return false;
        }
        return true;
    };

    const validatePassword = () => {
        if (!formData.newPassword.trim()) {
            toast.error("New password is required.");
            return false;
        }
        if (formData.newPassword.length < 6) {
            toast.error("Password must be at least 6 characters.");
            return false;
        }
        if (formData.newPassword !== formData.confirmPassword) {
            toast.error("Passwords do not match.");
            return false;
        }
        return true;
    };

    const sendOtp = async (e) => {
        e.preventDefault();
        if (!validateEmail()) return;

        try {
            setLoading(true);
            await axios.post(`${backend}/business_advisor/send-email-otp`, { 
                email: formData.email 
            });
            toast.success("OTP sent to your email!");
            setStep(2);
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to send OTP.");
        } finally {
            setLoading(false);
        }
    };

    const verifyOtp = async (e) => {
        e.preventDefault();
        if (!validateOtp()) return;

        try {
            setLoading(true);
            await axios.post(`${backend}/business_advisor/verify-email-otp`, {
                email: formData.email,
                otp: formData.otp
            });
            toast.success("OTP verified successfully!");
            setStep(3);
        } catch (error) {
            toast.error(error.response?.data?.message || "Invalid OTP.");
        } finally {
            setLoading(false);
        }
    };

    const resetPassword = async (e) => {
        e.preventDefault();
        if (!validatePassword()) return;

        try {
            setLoading(true);
            await axios.post(`${backend}/business_advisor/change-password`, {
                email: formData.email,
                newPassword: formData.newPassword
            });
            toast.success("Password reset successfully!");
            navigate('/business-advisor-signin');
        } catch (error) {
            toast.error(error.response?.data?.message || "Password reset failed.");
        } finally {
            setLoading(false);
        }
    };

    const renderStepContent = () => {
        switch (step) {
            case 1:
                return (
                    <>
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Email
                            </label>
                            <input
                                type="email"
                                placeholder="Enter your registered email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="w-full p-3 rounded-lg bg-gray-800 text-white placeholder-gray-500 focus:ring-blue-500 focus:outline-none"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full flex items-center cursor-pointer justify-center gap-2 bg-gradient-to-br from-blue-600 to-purple-600 text-white font-semibold py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300"
                        >
                            Send OTP <GoArrowUpRight size={18} />
                        </button>
                    </>
                );

            case 2:
                return (
                    <>
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                OTP Verification
                            </label>
                            <input
                                type="text"
                                placeholder="Enter 6-digit OTP"
                                value={formData.otp}
                                maxLength={6}
                                onChange={(e) => setFormData({ ...formData, otp: e.target.value.replace(/\D/g, '') })}
                                className="w-full p-3 rounded-lg bg-gray-800 text-white placeholder-gray-500 focus:ring-blue-500 focus:outline-none"
                            />
                        </div>

                        <div className="flex justify-between items-center">
                            <button
                                type="button"
                                onClick={() => setStep(1)}
                                className="text-sm text-gray-400 hover:text-blue-400"
                            >
                                Back to Email
                            </button>
                            <button
                                type="button"
                                onClick={sendOtp}
                                className="text-sm text-gray-400 hover:text-blue-400"
                            >
                                Resend OTP
                            </button>
                        </div>

                        <button
                            type="submit"
                            className="w-full flex items-center cursor-pointer justify-center gap-2 bg-gradient-to-br from-blue-600 to-purple-600 text-white font-semibold py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300"
                        >
                            Verify OTP <GoArrowUpRight size={18} />
                        </button>
                    </>
                );

            case 3:
                return (
                    <>
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                New Password
                            </label>
                            <input
                                type="password"
                                placeholder="Enter new password"
                                value={formData.newPassword}
                                onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                                className="w-full p-3 rounded-lg bg-gray-800 text-white placeholder-gray-500 focus:ring-blue-500 focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Confirm Password
                            </label>
                            <input
                                type="password"
                                placeholder="Confirm new password"
                                value={formData.confirmPassword}
                                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                className="w-full p-3 rounded-lg bg-gray-800 text-white placeholder-gray-500 focus:ring-blue-500 focus:outline-none"
                            />
                        </div>

                        <div className="flex justify-between items-center">
                            <button
                                type="button"
                                onClick={() => setStep(2)}
                                className="text-sm text-gray-400 hover:text-blue-400"
                            >
                                Back to OTP
                            </button>
                        </div>

                        <button
                            type="submit"
                            className="w-full flex items-center cursor-pointer justify-center gap-2 bg-gradient-to-br from-blue-600 to-purple-600 text-white font-semibold py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300"
                        >
                            Reset Password <GoArrowUpRight size={18} />
                        </button>
                    </>
                );

            default:
                return null;
        }
    };

    return (
        <>
            {loading && <LoadingSpinner />}
            <div className="pt-6 relative z-50 w-full bg-[#010916]">
                <Navbar />
            </div>
            <div className="w-full flex flex-col justify-center items-center md:pt-10 min-h-screen bg-[#010916] px-4">
                <div className="w-full max-w-[500px] bg-gray-900 rounded-2xl border border-gray-800 p-6 md:p-8 shadow-2xl shadow-blue-900/10">
                    <h1 className="text-3xl md:text-4xl font-bold text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-6">
                        {step === 1 ? 'Reset Your Password' : 
                         step === 2 ? 'Verify OTP' : 
                         'Create New Password'}
                    </h1>

                    <form onSubmit={
                        step === 1 ? sendOtp :
                        step === 2 ? verifyOtp :
                        resetPassword
                    } className="space-y-6">
                        {renderStepContent()}

                        <div className="flex flex-col md:flex-row justify-center gap-4 mt-4">
                            {step === 1 && (
                                <Link
                                    to="/business-advisor-signup"
                                    className="text-sm text-gray-400 hover:text-purple-400 text-center"
                                >
                                    Create new account
                                </Link>
                            )}
                            {step !== 1 && (
                                <Link
                                    to="/business-advisor-signin"
                                    className="text-sm text-gray-400 hover:text-blue-400 text-center"
                                >
                                    Remember your password? Sign In
                                </Link>
                            )}
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}

export default ForgotPassword;
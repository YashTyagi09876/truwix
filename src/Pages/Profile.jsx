import React from "react";
import Navbar from "../Components/Navbar";
import BusinessAdvisorDashboard from "../Components/Businescomponent/Section7";
import { jwtDecode } from "jwt-decode";
import { BUSINESS_ADVISOR } from "../Utils/enum";
import { useEffect, useState } from "react";
import Section3 from "../Components/Businescomponent/Section3";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const backend = import.meta.env.VITE_BACKEND;

const Profile = () => {
  const [businessAdvisor, setBusinessAdvisor] = useState(false);
  const [userData, setUserData] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
  });
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  async function getBusinessAdvisor(id) {
    try {
      setLoading(true);
      const response = await axios.get(`${backend}/business_advisor/${id}`);
      if (response.data.status === "Success") {
        const advisorData = response.data.data.business_advisor;
        setBusinessAdvisor(advisorData);
        setUserData(advisorData);
        // Initialize form data
        setFormData({
          firstName: advisorData.firstName || "",
          lastName: advisorData.lastName || "",
          email: advisorData.email || "",
          phoneNumber: advisorData.phoneNumber || "",
        });
        setLoading(false);
      }
    } catch (error) {
      console.log("Error while getting details about business advisor", error);
      setLoading(false);
    }
  }

  useEffect(() => {
    const token = JSON.parse(localStorage.getItem("token"));
    if (token) {
      const decoded = jwtDecode(token);
      if (decoded.role === BUSINESS_ADVISOR) {
        getBusinessAdvisor(decoded.userId);
      }
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setErrorMessage("");
      setSuccessMessage("");

      const token = JSON.parse(localStorage.getItem("token"));
      const decoded = jwtDecode(token);
      const userId = decoded.userId;

      const updateData = {
        business_advisor: {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phoneNumber: formData.phoneNumber,
        },
      };

      const response = await axios.post(
        `${backend}/business_advisor/${userId}/update`,
        updateData,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.status === "Success") {
        setSuccessMessage("Profile updated successfully!");
        // Refresh user data
        await getBusinessAdvisor(userId);
        setEditMode(false);
        setTimeout(() => setSuccessMessage(""), 3000);
      } else {
        setErrorMessage("Failed to update profile");
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      setErrorMessage(
        error.response?.data?.data?.message || "Error updating profile"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  if (loading && !userData) {
    return (
      <div className="w-full h-screen bg-black flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="w-full h-auto bg-black min-h-screen">
      <div className="pt-6 relative z-50">
        <Navbar />
      </div>

      {businessAdvisor ? (
        <div className="px-4 md:px-10 lg:px-20 py-8">
          <div className="w-full">
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-white text-3xl font-bold">
                Business Advisor Profile
              </h1>
              <div className="flex space-x-4">
                {!editMode && (
                  <button
                    onClick={() => setEditMode(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
                  >
                    Edit Profile
                  </button>
                )}
                <button
                  onClick={handleLogout}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
                >
                  Logout
                </button>
              </div>
            </div>

            {successMessage && (
              <div className="mb-4 p-4 bg-green-800 text-green-100 rounded">
                {successMessage}
              </div>
            )}
            {errorMessage && (
              <div className="mb-4 p-4 bg-red-800 text-red-100 rounded">
                {errorMessage}
              </div>
            )}

            {editMode ? (
              <form
                onSubmit={handleSubmit}
                className="bg-gray-900 p-6 rounded-lg"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-300 mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="w-full bg-gray-800 text-white p-3 rounded"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="w-full bg-gray-800 text-white p-3 rounded"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-gray-800 text-white p-3 rounded"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 mb-2">
                      phoneNumber
                    </label>
                    <input
                      type="tel"
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleInputChange}
                      className="w-full bg-gray-800 text-white p-3 rounded"
                    />
                  </div>
                </div>
                <div className="mt-6 flex justify-end space-x-4">
                  <button
                    type="button"
                    onClick={() => setEditMode(false)}
                    className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded"
                    disabled={loading}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded"
                    disabled={loading}
                  >
                    {loading ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </form>
            ) : (
              <div className="bg-gray-900 p-6 rounded-lg">
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="md:w-1/3">
                    <div className="bg-gray-800 rounded-lg p-4 mb-4">
                      <div className="w-32 h-32 bg-gray-700 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl text-gray-400">
                        {userData.firstName?.charAt(0).toUpperCase()}
                        {userData.lastName?.charAt(0).toUpperCase()}
                      </div>
                      <h2 className="text-white text-xl font-bold text-center">
                        {userData?.firstName} {userData?.lastName}
                      </h2>
                    </div>
                    <div className="bg-gray-800 rounded-lg p-4">
                      <h3 className="text-white font-semibold mb-3">
                        Contact Information
                      </h3>
                      <p className="text-gray-300 mb-2">
                        <span className="text-gray-400">Email:</span>{" "}
                        {userData?.email}
                      </p>
                      {userData?.phoneNumber && (
                        <p className="text-gray-300">
                          <span className="text-gray-400">phoneNumber:</span>{" "}
                          {userData.phoneNumber}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="md:w-2/3">
                    <BusinessAdvisorDashboard />
                  </div>
                </div>
              
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="text-center mt-6">
          <h1 className="text-white md:text-[72px] text-2xl font-bold">
            {userData ? "You don't have permission" : "You're Logged Out"}
          </h1>
          <div className="w-full flex flex-col justify-center items-center mt-4 pb-20">
            <p className="text-[16px] md:text-[24px] text-gray-500 ">
              {userData
                ? "Your account doesn't have business advisor privileges."
                : "Sign in to your account to access the Business Advisor Dashboard and manage your profile."}
              <br />
              {!userData && (
                <>
                  If you don't have an account, please sign up to become a
                  Business Advisor.
                  <br />
                  <br />
                  <span>
                    <Section3 />
                  </span>
                </>
              )}
              Thank you for your interest in our Business Advisor Program.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;

import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const BusinessAdvisorContact = ({ isAuthenticated }) => {
  const [formData, setFormData] = useState({
    projectTitle: '',
    projectDescription: '',
    timeline: '',
    budget: '',
    contactName: '',
    contactEmail: '',
    phone: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 relative" style={{ backgroundColor: '#010916' }}>
      <div className={`max-w-3xl mx-auto ${!isAuthenticated ? 'blur-sm pointer-events-none' : ''}`}>
        <div className="bg-gray-900 bg-opacity-50 rounded-2xl p-8 shadow-xl border border-gray-800">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">
            Project Submission Portal
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Project Title
                </label>
                <input
                  type="text"
                  name="projectTitle"
                  placeholder='Project Title'
                  value={formData.projectTitle}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  name="contactName"
                  placeholder='Your Name'
                  value={formData.contactName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Project Description
              </label>
              <textarea
                name="projectDescription"
                placeholder='Project Description'
                value={formData.projectDescription}
                onChange={handleChange}
                rows="4"
                className="w-full px-4 py-3 resize-none bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Estimated Timeline
                </label>
                <select
                  name="timeline"
                  placeholder='Estimated Timeline'
                  value={formData.timeline}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                >
                  <option value="">Select Timeline</option>
                  <option value="1-3 months">1-3 months</option>
                  <option value="3-6 months">3-6 months</option>
                  <option value="6+ months">6+ months</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Estimated Budget ($)
                </label>
                <input
                  type="number"
                  placeholder='Estimated Budget'
                  name="budget"
                  onWheel={(e) => e.target.blur()}
                  value={formData.budget}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Contact Email
                </label>
                <input
                  type="email"
                  name="contactEmail"
                  placeholder='Contact Email'
                  value={formData.contactEmail}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-6 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition-all duration-200 transform hover:scale-105"
            >
              Submit Project Details
            </button>
          </form>
        </div>
      </div>

      {!isAuthenticated && (
        <div className="absolute inset-0 flex items-center justify-center backdrop-filter backdrop-blur-sm">
          <div className="text-center p-8 bg-gray-900 bg-opacity-80 rounded-xl border border-gray-800">
            <h3 className="text-2xl font-bold text-white mb-4">
              🔒 Secure Submission Portal
            </h3>
            <p className="text-gray-300 mb-6 max-w-md mx-auto">
              To submit your project details and connect with our team, please sign in to your Business Advisor account.
            </p>
            <Link
              to='/business-advisor-signin'
              className="inline-block px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition-all duration-200"
            >
              Sign In to Continue
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default BusinessAdvisorContact;
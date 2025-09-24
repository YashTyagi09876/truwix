import React, { useEffect, useState } from "react";
import {
  CheckCircle,
  Clock,
  DollarSign,
  TrendingUp,
  FileText,
  ChevronDown,
  ArrowRight,
  User,
  LogOut,
  Mail,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import LoadingSpinner from "../../Utils/LoadingSpinner";
import { BUSINESS_ADVISOR } from "../../Utils/enum";
import { toast } from "react-toastify";
import { convertUTCtoIST2 } from "../../Utils/TimeConverter";

const backend = import.meta.env.VITE_BACKEND;

const CreateProjectPopup = ({ onClose, referredBy, id }) => {
  const [formData, setFormData] = useState({
    leadName: "",
    referredBy: referredBy, // Auto-filled
    referredByType: BUSINESS_ADVISOR,
    description: "",
    business_advisorId: id,
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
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
      const response = await axios.post(`${backend}/lead-crm/new`, formData); // Replace with your API endpoint
      if (response.data.status === "Success") {
        setLoading(false);
        toast.success("Project created successfully!. Stay tuned for updates.");
        onClose(); // Close the popup after successful submission
      }
    } catch (error) {
      setLoading(false);
      console.error("Error creating project:", error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      {loading && <LoadingSpinner />}
      <div className="bg-gray-900 rounded-lg p-6 w-full max-w-md border border-gray-800">
        <h2 className="text-xl font-semibold text-gray-100 mb-4">
          Create New Project
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Lead Name */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Lead Name
            </label>
            <input
              type="text"
              placeholder="Enter the name of the lead..."
              name="leadName"
              value={formData.leadName}
              onChange={handleChange}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-100 focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          {/* Referred By (Auto-filled) */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Referred By
            </label>
            <input
              type="text"
              name="referredBy"
              value={formData.referredBy}
              readOnly
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-gray-300 cursor-not-allowed"
            />
          </div>

          {/* Referred By Type */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Referred By Type
            </label>
            <input
              type="text"
              name="referredByType"
              value={formData.referredByType}
              readOnly
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-gray-300 cursor-not-allowed"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Description
            </label>
            <textarea
              name="description"
              placeholder="Describe the project in a few words..."
              value={formData.description}
              onChange={handleChange}
              className="w-full resize-none bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-100 focus:outline-none focus:border-blue-500"
              rows="3"
              required
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-gray-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
            >
              Create Project
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const BusinessAdvisorDashboard = () => {
  const [expandedProject, setExpandedProject] = useState(null);
  const [loading, setLoading] = useState(false);
  const [projects, setProjects] = useState([]);
  const [businessAdvisor, setBusinessAdvisor] = useState({});
  const [createProjectPopup, setCreateProjectPopup] = useState(false);
  const navigate = useNavigate();

  const handleSignOut = () => {
    setLoading(true);
    // Add your sign-out logic here
    setTimeout(() => {
      localStorage.removeItem("token");
      setLoading(false);
      navigate("/");
    }, 2000);
  };

  async function getBusinessAdvisor(id) {
    try {
      setLoading(true);
      const response = await axios.get(`${backend}/business_advisor/${id}`);
      if (response.data.status === "Success") {
        setBusinessAdvisor(response.data.data.business_advisor);
        setLoading(false);
      }
    } catch (error) {
      console.log("Error while getting details about business advisor", error);
      setLoading(false);
    }
  }


  const toggleProject = (projectId) => {
    setExpandedProject(expandedProject === projectId ? null : projectId);
  };

  useEffect(() => {
    const token = JSON.parse(localStorage.getItem("token"));
    if (token) {
      const decoded = jwtDecode(token);
      if (decoded.role === BUSINESS_ADVISOR) {
        getBusinessAdvisor(decoded.userId);
      }
    }
  }, []);

  async function getProjects(id) {
    if (!id) {
      console.error("No advisor ID provided");
      return;
    }

    try {
      setLoading(true);
      const token = JSON.parse(localStorage.getItem("token"));

      if (!token) {
        navigate("/login");
        return;
      }

      const response = await axios.post(
        `${backend}/project/list`,
        {
          pageNum: 1,
          pageSize: 100, // Increased page size to get all relevant projects
          filters: {
            business_advisorId: id, // Ensure this matches your backend field name
          },
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.status === "Success") {
        // Improved filtering with null checks
        const filteredProjects = response.data.data.projectList.filter(
          (project) =>
            project.business_advisorId &&
            (project.business_advisorId._id === id ||
              project.business_advisorId === id)
        );

        setProjects(filteredProjects);
      } else {
        toast.error("Failed to fetch projects");
      }
    } catch (error) {
      console.error("Error fetching projects:", error);
      toast.error(error.response?.data?.message || "Failed to load projects");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const token = JSON.parse(localStorage.getItem("token"));
    if (token) {
      try {
        const decoded = jwtDecode(token);
        if (decoded.role === BUSINESS_ADVISOR && decoded.userId) {
          getProjects(decoded.userId);
        }
      } catch (error) {
        console.error("Token decoding error:", error);
        toast.error("Session error - please login again");
      }
    }
  }, []);


  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
       <div className="w-full flex justify-center my-6">
      {projects.length > 0 && (
        <div className="mb-6">
          {" "}
          {/* Added margin for spacing */}
          <button
            onClick={() => setCreateProjectPopup(true)}
            className="flex cursor-pointer items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 4.5v15m7.5-7.5h-15"
              />
            </svg>
            <span>Create New Project</span>
          </button>
        </div>
      )}
      </div>
      {loading && <LoadingSpinner />}
      {createProjectPopup && (
        <CreateProjectPopup
          onClose={() => setCreateProjectPopup(false)}
          referredBy={
            businessAdvisor?.firstName + " " + businessAdvisor?.lastName
          }
          id={businessAdvisor?._id}
        />
      )}
      {/* User Details Section */}
      <div className="bg-gray-900 rounded-xl p-6 border border-gray-800 mb-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-900/20 rounded-lg">
              <User className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-100">
                {businessAdvisor?.firstName} {businessAdvisor?.lastName}
              </h3>
              <p className="text-sm text-gray-400 flex items-center gap-2">
                <Mail className="w-4 h-4" />
                {businessAdvisor?.email}
              </p>
            </div>
          </div>
          <button
            onClick={handleSignOut}
            className="flex items-center cursor-pointer gap-2 px-4 py-2 bg-red-600/20 hover:bg-red-700/30 text-red-400 rounded-lg transition-all group"
          >
            <LogOut className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span className="block text-sm">Sign Out</span>
          </button>
        </div>
      </div>

      {/* Projects Section */}
      <div className="space-y-8">
        {projects.length > 0 ? (
          projects.map((project) => {
            const isExpanded = expandedProject === project._id;
            const currentPhases = project.phases || [];
            const totalPayout = currentPhases.reduce(
              (total, phase) =>
                total +
                phase.payment.reduce((sum, pay) => sum + (pay.amount * (pay.referredComissionPercentage/100) || 0), 0),
              0
            );

            return (
              <div
                key={project._id}
                className="bg-gray-700/20 p-4 rounded-lg border border-gray-600 hover:border-blue-400 transition-all"
              >
                {/* Project Header */}
                <div className="flex justify-between items-center">
                  <div
                    className="flex items-center gap-4 flex-1 cursor-pointer"
                    onClick={() => toggleProject(project._id)}
                  >
                    <ChevronDown
                      className={`w-5 h-5 text-white transition-transform ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                    <div>
                      <h4 className="font-semibold text-white">
                        {project.project_name}
                      </h4>
                      <p
                        className={`text-sm ${
                          project.project_status === "completed"
                            ? "text-green-400"
                            : "text-blue-400"
                        }`}
                      >
                        {project.project_status === "completed"
                          ? "Completed"
                          : "In Progress"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="text-md font-bold text-white">
                      Total Payout:{" "}
                      <span className="text-green-500">
                        ₹{totalPayout?.toLocaleString()}
                      </span>
                    </p>
                  </div>
                </div>

                {/* Project Details */}
                {isExpanded && (
                  <div className="space-y-3 mt-4">
                    {/* Phases and Payments */}
                    {currentPhases.map((phase, phaseIndex) => (
                      <div
                        key={phaseIndex}
                        className="p-3 bg-gray-800 rounded-lg"
                      >
                        <div className="flex flex-col gap-2">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                              <div>
                                <span className="w-2 h-2 bg-green-500 rounded-full inline-block mr-2"></span>
                              </div>
                              <div>
                                <p className="font-medium uppercase text-white">
                                  {phase.phaseName.replace(/_/g, " ")}
                                </p>
                                <p className="text-sm text-gray-400">
                                  {convertUTCtoIST2(phase.phaseDate)}
                                </p>
                              </div>
                            </div>
                            <div className="flex flex-col gap-4 h-auto">
                              <div className="flex items-center gap-4">
                                {phase.phaseName !== "INITIAL_TALKS" &&
                                  phase.phaseName !== "initial_talks" && (
                                    <p className="text-sm text-green-500">
                                      Rs.{" "}
                                      {phase.payment.length > 1
                                        ? phase.payment.reduce(
                                            (total, pay) =>
                                              total + ((pay.amount * (pay.referredComissionPercentage/100))|| 0),
                                            0
                                          )
                                        : phase.payment[0]?.amount * (phase.payment[0]?.referredComissionPercentage/100)}
                                    </p>
                                  )}
                                <p className="text-sm text-gray-400">
                                  Phase {phaseIndex + 1}
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="w-full flex gap-4">
                            <div className="border-r border-gray-400"></div>
                            <div className="w-full">
                              {phase.payment.length > 1 && (
                                <div className="w-full flex flex-col gap-2">
                                  <span className="text-gray-300">
                                    Installments
                                  </span>
                                  {phase.payment.map((pay, index) => (
                                    <div
                                      key={index}
                                      className="w-full flex items-center justify-between bg-[#364153] p-3 rounded-lg"
                                    >
                                      <div className="flex items-center gap-2">
                                        <span className="text-green-500">
                                          ●
                                        </span>
                                        <div className="flex flex-col">
                                          <p className="text-sm text-green-500">
                                            ₹{(pay.amount * (pay.referredComissionPercentage/100)) }
                                          </p>
                                          <p className="text-xs text-gray-400">
                                            {convertUTCtoIST2(pay.date)}
                                          </p>
                                        </div>
                                      </div>
                                      <p className="text-sm text-green-400">
                                        paid
                                      </p>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
            <div className="w-24 h-24 mb-6 text-gray-500">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-full h-full"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m5.231 13.481L15 17.25m-4.5-15H5.625c-.621 0-1.125.504-1.125 1.125v16.5c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9zm3.75 11.625a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-gray-100 mb-3">
              No Projects Found
            </h2>
            <p className="text-gray-400 mb-6 max-w-md">
              It looks like there are no projects available at the moment. Start
              a new project or check back later for updates.
            </p>
            <button
              onClick={() => setCreateProjectPopup(true)}
              className="flex cursor-pointer items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-5 h-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4.5v15m7.5-7.5h-15"
                />
              </svg>
              <span>Create New Project</span>
            </button>
          </div>
        )}
      </div>
     
    </div>
  );
};

export default BusinessAdvisorDashboard;

import React, { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import {
  FiUsers,
  FiDollarSign,
  FiPackage,
  FiActivity,
  FiSettings,
  FiPlus,
  FiUserPlus,
  FiTrash2,
} from "react-icons/fi";
import { HiOutlineStatusOnline } from "react-icons/hi";
import Navbar from "../Navbar";
import { toast } from "react-toastify";

const backend = import.meta.env.VITE_BACKEND || "http://localhost:8080";

const data = [
  { name: "Web Dev", projects: 12 },
  { name: "UI/UX", projects: 8 },
  { name: "Marketing", projects: 15 },
  { name: "Sales", projects: 10 },
];

const recentProjects = [
  {
    id: 1,
    client: "StartupX",
    service: "Web Development",
    status: "In Progress",
  },
  { id: 2, client: "TechCorp", service: "UI/UX Design", status: "Completed" },
  {
    id: 3,
    client: "EcomStore",
    service: "Digital Marketing",
    status: "Pending",
  },
];

const AdminDashboard = () => {
  const [showAddAdminForm, setShowAddAdminForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "SUB_ADMIN",
  });
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [admins, setAdmins] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Fetch admins on component mount

  const fetchAdmins = async () => {
    try {
      const response = await fetch(`${backend}/admin/list`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          pageNum: 1,
          pageSize: 50,
          filters: {},
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setAdmins(data.data.adminList);
      } else {
        setErrorMessage(data.data.message || "Failed to fetch admins");
      }
    } catch (error) {
      setErrorMessage("Failed to fetch admins. Please try again.");
      console.error("Error:", error);
    }
  };

  useEffect(() => {
    fetchAdmins();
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
    setErrorMessage("");
    setSuccessMessage("");
    setIsLoading(true);

    // Validation
    if (!formData.name || !formData.email || !formData.password) {
      setErrorMessage("Name, email, and password are required");
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch(`${backend}/admin/new`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          ...formData,
          role: "sub-admin",
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        // Changed from status === "Success" to response.ok
        throw new Error(data.message || "Failed to create admin");
      }

      // Add new admin to the list
      setAdmins((prevAdmins) => [...prevAdmins, data.admin]);
      setSuccessMessage("Sub-admin created successfully!");
      toast.success("Sub-admin created successfully!");

      // Reset form and close it
      setFormData({
        name: "",
        email: "",
        phone: "",
        password: "",
        role: "SUB_ADMIN",
      });
      setShowAddAdminForm(false);
      fetchAdmins(); // Refresh the list of admins
    } catch (error) {
      setErrorMessage(
        error.message || "Failed to create admin. Please try again."
      );
      toast.error(error.message || "Failed to create admin. Please try again.");
      console.error("Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this admin?")) {
      try {
        const response = await fetch(`${backend}/admin/${id}/remove`, {
          method: "POST", // Keeping POST as per your request
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json", // Ensure the server can parse the request properly
          },
          body: JSON.stringify({ id }), // Sending the id in the body as per backend expectations (if needed)
        });

        if (!response.status === "Success") {
          throw new Error("Failed to delete admin");
        }

        // Update the admins state by filtering out the deleted admin
        setAdmins((prevAdmins) =>
          prevAdmins.filter((admin) => admin._id !== id)
        );

        // Set success message and clear it after a delay
        setSuccessMessage("Admin deleted successfully!");
        toast.success("Admin deleted successfully!");
        setTimeout(() => setSuccessMessage(""), 3000);
      } catch (error) {
        setErrorMessage(
          error.message || "Failed to delete admin. Please try again."
        );
        toast.error(
          error.message || "Failed to delete admin. Please try again."
        );
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#010916] text-gray-100 w-full">
      <div className="pt-6 relative z-50">
        <Navbar />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-10">
        {/* Success Message */}
        {successMessage && (
          <div className="mb-6 p-4 bg-green-900/30 text-green-400 rounded-lg border border-green-800">
            {successMessage}
          </div>
        )}

        {/* Error Message */}
        {errorMessage && (
          <div className="mb-6 p-4 bg-red-900/30 text-red-400 rounded-lg border border-red-800">
            {errorMessage}
          </div>
        )}

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <div className="flex items-center">
              <div className="bg-blue-900/30 p-3 rounded-full mr-4">
                <FiUsers className="text-blue-400" size={24} />
              </div>
              <div>
                <p className="text-gray-400">Total Clients</p>
                <p className="text-2xl font-bold text-blue-400">42</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <div className="flex items-center">
              <div className="bg-green-900/30 p-3 rounded-full mr-4">
                <FiDollarSign className="text-green-400" size={24} />
              </div>
              <div>
                <p className="text-gray-400">Revenue</p>
                <p className="text-2xl font-bold text-green-400">$25.4K</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <div className="flex items-center">
              <div className="bg-purple-900/30 p-3 rounded-full mr-4">
                <FiPackage className="text-purple-400" size={24} />
              </div>
              <div>
                <p className="text-gray-400">Active Projects</p>
                <p className="text-2xl font-bold text-purple-400">18</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <div className="flex items-center">
              <div className="bg-orange-900/30 p-3 rounded-full mr-4">
                <HiOutlineStatusOnline className="text-orange-400" size={24} />
              </div>
              <div>
                <p className="text-gray-400">Active Services</p>
                <p className="text-2xl font-bold text-orange-400">8</p>
              </div>
            </div>
          </div>
        </div>

        {/* Admin Management Section */}
        <div className="mt-8 bg-gray-800 p-6 rounded-lg border border-gray-700">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-blue-400">
              Admin Management
            </h2>
            <button
              onClick={() => {
                setShowAddAdminForm(!showAddAdminForm);
                if (!showAddAdminForm) {
                  setFormData({
                    name: "",
                    email: "",
                    phone: "",
                    password: "",
                    role: "SUB_ADMIN",
                  });
                }
              }}
              className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              {showAddAdminForm ? (
                <>
                  <FiPlus className="mr-2" /> Hide Form
                </>
              ) : (
                <>
                  <FiUserPlus className="mr-2" /> Add Sub-Admin
                </>
              )}
            </button>
          </div>

          {showAddAdminForm && (
            <form onSubmit={handleSubmit} className="mb-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-400 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-400 mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-400 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-gray-400 mb-2">Password *</label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                    minLength="6"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-gray-400 mb-2">Role *</label>
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleInputChange}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                    disabled
                  >
                    <option value="SUB_ADMIN">Sub Admin</option>
                  </select>
                </div>
              </div>

              <div className="mt-6 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddAdminForm(false);
                  }}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors disabled:opacity-50"
                  disabled={isLoading}
                >
                  {isLoading ? "Processing..." : "Create Sub-Admin"}
                </button>
              </div>
            </form>
          )}

          {/* Admins List */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-gray-400 border-b border-gray-700">
                  <th className="pb-3">Name</th>
                  <th className="pb-3">Email</th>
                  <th className="pb-3">Phone</th>
                  <th className="pb-3">Role</th>
                  <th className="pb-3">Created</th>
                  <th className="pb-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {admins.map((admin) => (
                  <tr
                    key={admin?._id}
                    className="border-b border-gray-700 last:border-b-0 hover:bg-gray-700/30"
                  >
                    <td className="py-4">{admin?.name}</td>
                    <td className="text-gray-300">{admin?.email}</td>
                    <td className="text-gray-400">{admin?.phone || "-"}</td>
                    <td>
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${
                          admin?.role === "SUPER_ADMIN"
                            ? "bg-purple-900/30 text-purple-400"
                            : "bg-blue-900/30 text-blue-400"
                        }`}
                      >
                        {admin?.role}
                      </span>
                    </td>
                    <td className="text-gray-400">
                      {new Date(admin?.created_at).toLocaleDateString("en-IN", {
                        timeZone: "Asia/Kolkata", // Explicitly setting the time zone to IST
                      })}
                    </td>

                    <td className="text-right">
                      <div className="flex justify-end">
                        {admin?.role !== "SUPER_ADMIN" && (
                          <button
                            onClick={() => handleDelete(admin?._id)}
                            className="p-2 text-red-400 hover:bg-red-900/30 rounded-lg"
                            title="Delete"
                          >
                            <FiTrash2 size={18} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Main Content */}
        <div className="hidden sm:grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          {/* Projects Chart */}
          <div className="lg:col-span-2 bg-gray-800 p-6 rounded-lg border border-gray-700">
            <h2 className="text-xl font-semibold mb-4 text-blue-400">
              Projects Overview
            </h2>
            <BarChart width={500} height={300} data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip
                contentStyle={{ backgroundColor: "#1F2937", border: "none" }}
                itemStyle={{ color: "#E5E7EB" }}
              />
              <Legend />
              <Bar dataKey="projects" fill="#3B82F6" />
            </BarChart>
          </div>

          {/* Recent Projects */}
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <h2 className="text-xl font-semibold mb-4 text-purple-400">
              Recent Projects
            </h2>
            <div className="space-y-4">
              {recentProjects.map((project) => (
                <div key={project.id} className="border-b border-gray-700 pb-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-medium">{project.client}</p>
                      <p className="text-sm text-gray-400">{project.service}</p>
                    </div>
                    <span
                      className={`px-2 py-1 rounded-full text-sm ${
                        project.status === "Completed"
                          ? "bg-green-900/30 text-green-400"
                          : project.status === "In Progress"
                          ? "bg-blue-900/30 text-blue-400"
                          : "bg-yellow-900/30 text-yellow-400"
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Services Management */}
        <div className="mt-8 bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h2 className="text-xl font-semibold mb-4 text-green-400">
            Services Management
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              "Web Development",
              "UI/UX Design",
              "Digital Marketing",
              "Sales Consulting",
            ].map((service, index) => (
              <div
                key={index}
                className="p-4 border border-gray-700 rounded-lg hover:bg-gray-700/30 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">{service}</span>
                  <span className="h-2 w-2 bg-green-500 rounded-full"></span>
                </div>
                <p className="text-sm text-gray-400 mt-2">
                  Active Projects: {Math.floor(Math.random() * 10) + 1}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mt-8 bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h2 className="text-xl font-semibold mb-4 text-orange-400">
            Recent Client Inquiries
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-gray-400 border-b border-gray-700">
                  <th className="pb-3">Client</th>
                  <th className="pb-3">Service</th>
                  <th className="pb-3">Date</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {[1, 2, 3].map((item) => (
                  <tr
                    key={item}
                    className="border-b border-gray-700 last:border-b-0"
                  >
                    <td className="py-4">Client {item}</td>
                    <td className="text-gray-300">Service {item}</td>
                    <td className="text-gray-400">2023-0{item}-15</td>
                    <td>
                      <span className="bg-blue-900/30 text-blue-400 px-2 py-1 rounded-full text-sm">
                        New
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

import React, { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";

import {
  ChevronDown,
  User,
  Clock,
  CheckCircle,
  XCircle,
  Filter,
  Search,
  DollarSign,
  Percent,
  Calendar,
} from "lucide-react";
import Navbar from "../../Navbar";
import axios from "axios";
import { convertUTCtoIST2 } from "../../../Utils/TimeConverter";
import LoadingSpinner from "../../../Utils/LoadingSpinner";
import { toast } from "react-toastify";
import { BUSINESS_ADVISOR } from "../../../Utils/enum";
import * as XLSX from "xlsx";

const backend = import.meta.env.VITE_BACKEND;

const EditLeadForm = ({ lead, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    leadName: lead.leadName,
    referredBy: lead.referredBy,
    created_at: lead.created_at,
    phases: lead.phases,
    totalDealValue: lead.totalDealValue || 0,
    netRevenue: lead.netRevenue || 0,
  });

  const showFinancials =
    formData.phases?.length > 0 &&
    formData.phases[formData.phases.length - 1].status === "closed";

  // Automatically calculate netRevenue
  useEffect(() => {
    const netRevenue = formData.totalDealValue;
    setFormData((prev) => ({ ...prev, netRevenue }));
  }, [formData.totalDealValue]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handlePhaseChange = (index, field, value) => {
    const updatedPhases = [...formData.phases];
    updatedPhases[index][field] = value;
    setFormData({ ...formData, phases: updatedPhases });
  };

  const handleAddPhase = () => {
    const updatedPhases = [...formData.phases];
    if (updatedPhases.length > 0) {
      updatedPhases[updatedPhases.length - 1].status = "completed"; // Set the last phase to "completed"
    }
    const newPhase = { phaseTitle: "", date: new Date(), status: "current" };
    setFormData({ ...formData, phases: [...updatedPhases, newPhase] });
  };

  const handleDeletePhase = (index) => {
    const updatedPhases = [...formData.phases];
    updatedPhases.splice(index, 1); // Remove the phase at the specified index
    setFormData({ ...formData, phases: updatedPhases });
  };

  const handleSave = () => {
    onSave(formData); // Send the updated formData (including calculated netRevenue) to the parent component
  };

  return (
    <div className="p-6 space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-400">
          Lead Name
        </label>
        <input
          type="text"
          name="leadName"
          value={formData.leadName}
          onChange={handleChange}
          className="w-full p-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:border-blue-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-400">
          Referred By
        </label>
        <input
          type="text"
          name="referredBy"
          value={formData.referredBy}
          onChange={handleChange}
          className="w-full p-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:border-blue-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-400">
          Lead Date
        </label>
        <input
          type="datetime-local"
          name="created_at"
          value={formData.created_at}
          onChange={handleChange}
          className="w-full p-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:border-blue-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-400">
          Phases
        </label>
        {formData.phases.map((phase, index) => (
          <div key={index} className="mb-4">
            <input
              type="text"
              value={phase.phaseTitle}
              onChange={(e) =>
                handlePhaseChange(index, "phaseTitle", e.target.value)
              }
              className="w-full p-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:border-blue-500"
            />
            <select
              value={phase.status}
              onChange={(e) =>
                handlePhaseChange(index, "status", e.target.value)
              }
              className="w-full p-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:border-blue-500"
            >
              <option value="current">Current</option>
              <option value="completed">Completed</option>
              <option value="lost">Lost</option>
              <option value="closed">Closed</option>
            </select>
            {phase.status === "lost" && (
              <input
                type="text"
                value={phase.lostReason || ""}
                onChange={(e) =>
                  handlePhaseChange(index, "lostReason", e.target.value)
                }
                className="w-full p-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:border-blue-500"
                placeholder="Lost Reason"
              />
            )}
            <button
              onClick={() => handleDeletePhase(index)}
              className="mt-2 p-2 bg-red-500 text-white rounded-lg"
            >
              Delete Phase
            </button>
          </div>
        ))}
        <button
          onClick={handleAddPhase}
          className="mt-2 p-2 bg-blue-500 text-white rounded-lg"
        >
          Add Phase
        </button>
      </div>
      {/* Add fields for totalDealValue and referrerCommission */}
      {showFinancials && (
        <>
          <div>
            <label className="block text-sm font-medium text-gray-400">
              Total Deal Value
            </label>
            <input
              type="number"
              name="totalDealValue"
              value={formData.totalDealValue}
              onChange={handleChange}
              className="w-full p-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400">
              Net Revenue
            </label>
            <input
              type="number"
              name="netRevenue"
              value={formData.netRevenue}
              readOnly
              className="w-full p-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:border-blue-500"
            />
          </div>
        </>
      )}
      <div className="flex justify-end space-x-4">
        <button
          onClick={onCancel}
          className="p-2 bg-gray-600 text-white rounded-lg"
        >
          Cancel
        </button>
        <button
          onClick={handleSave}
          className="p-2 bg-green-500 text-white rounded-lg"
        >
          Save
        </button>
      </div>
    </div>
  );
};

const BulkUploadModal = ({ onClose, onSuccess }) => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [previewData, setPreviewData] = useState([]);
  const [mapping, setMapping] = useState({
    leadName: "",
    description: "",
    email: "",
    phone: "",
  });

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    setFile(selectedFile);

    // Read the file and preview data
    const reader = new FileReader();
    reader.onload = (e) => {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: "array" });
      const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
      const jsonData = XLSX.utils.sheet_to_json(firstSheet);

      if (jsonData.length > 0) {
        setPreviewData(jsonData.slice(0, 5)); // Show first 5 rows as preview
        // Auto-detect mapping based on headers
        const headers = Object.keys(jsonData[0]);
        const autoMapping = {
          leadName: headers.find((h) => h.toLowerCase().includes("name")) || "",
          description:
            headers.find((h) => h.toLowerCase().includes("desc")) || "",
          email: headers.find((h) => h.toLowerCase().includes("email")) || "",
          phone:
            headers.find(
              (h) =>
                h.toLowerCase().includes("phone") ||
                h.toLowerCase().includes("mobile")
            ) || "",
        };
        setMapping(autoMapping);
      }
    };
    reader.readAsArrayBuffer(selectedFile);
  };

  const handleMappingChange = (field, value) => {
    setMapping((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    if (!file) {
      toast.error("Please select a file first");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("mapping", JSON.stringify(mapping));

      const response = await axios.post(
        `${backend}/lead-crm/bulk-upload`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${JSON.parse(
              localStorage.getItem("token")
            )}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (response.data.status === "Success") {
        toast.success(
          `Successfully uploaded ${response.data.data.count} leads`
        );
        onSuccess();
        onClose();
      } else {
        toast.error(response.data.message || "Failed to upload leads");
      }
    } catch (error) {
      console.error("Bulk upload error:", error);
      let errorMessage = "Failed to upload leads";
      if (error.response) {
        if (error.response.data && error.response.data.message) {
          errorMessage = error.response.data.message;
        } else if (error.response.status === 413) {
          errorMessage = "File too large. Please try a smaller file.";
        }
      }
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-[100]">
      <div className="bg-gray-900 rounded-lg p-6 w-full max-w-3xl border border-gray-800 max-h-[95vh] overflow-y-auto">
        <h2 className="text-xl font-semibold text-gray-100 mb-4">
          Bulk Upload Leads
        </h2>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Upload Excel/CSV File
          </label>
          <input
            type="file"
            accept=".xlsx,.xls,.csv"
            onChange={handleFileChange}
            className="w-full p-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:border-blue-500"
          />
          <p className="text-xs text-gray-400 mt-1">
            File should contain columns for Lead Name, Description, Email, and
            Phone
          </p>
        </div>

        {previewData.length > 0 && (
          <>
            <div className="mb-6">
              <h3 className="text-md font-medium text-gray-300 mb-2">
                Map Columns
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">
                    Lead Name
                  </label>
                  <select
                    value={mapping.leadName}
                    onChange={(e) =>
                      handleMappingChange("leadName", e.target.value)
                    }
                    className="w-full p-2 rounded-lg bg-gray-700 border border-gray-600"
                    required
                  >
                    <option value="">Select Column</option>
                    {Object.keys(previewData[0]).map((col) => (
                      <option key={col} value={col}>
                        {col}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">
                    Description
                  </label>
                  <select
                    value={mapping.description}
                    onChange={(e) =>
                      handleMappingChange("description", e.target.value)
                    }
                    className="w-full p-2 rounded-lg bg-gray-700 border border-gray-600"
                  >
                    <option value="">Select Column</option>
                    {Object.keys(previewData[0]).map((col) => (
                      <option key={col} value={col}>
                        {col}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">
                    Email
                  </label>
                  <select
                    value={mapping.email}
                    onChange={(e) =>
                      handleMappingChange("email", e.target.value)
                    }
                    className="w-full p-2 rounded-lg bg-gray-700 border border-gray-600"
                  >
                    <option value="">Select Column</option>
                    {Object.keys(previewData[0]).map((col) => (
                      <option key={col} value={col}>
                        {col}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">
                    Phone
                  </label>
                  <select
                    value={mapping.phone}
                    onChange={(e) =>
                      handleMappingChange("phone", e.target.value)
                    }
                    className="w-full p-2 rounded-lg bg-gray-700 border border-gray-600"
                  >
                    <option value="">Select Column</option>
                    {Object.keys(previewData[0]).map((col) => (
                      <option key={col} value={col}>
                        {col}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-md font-medium text-gray-300 mb-2">
                Preview (First 5 Rows)
              </h3>
              <div className="overflow-x-auto">
                <table className="min-w-full bg-gray-800 rounded-lg overflow-hidden">
                  <thead className="bg-gray-700">
                    <tr>
                      {Object.keys(previewData[0]).map((header) => (
                        <th
                          key={header}
                          className="px-4 py-2 text-left text-sm font-medium text-gray-300"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-700">
                    {previewData.map((row, i) => (
                      <tr key={i}>
                        {Object.values(row).map((cell, j) => (
                          <td
                            key={j}
                            className="px-4 py-2 text-sm text-gray-300"
                          >
                            {cell !== null && cell !== undefined
                              ? cell.toString()
                              : ""}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-600 text-white rounded-lg"
            disabled={loading}
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg"
            disabled={loading || !file || !mapping.leadName}
          >
            {loading ? "Uploading..." : "Upload Leads"}
          </button>
        </div>
      </div>
    </div>
  );
};

const CreateProjectPopup2 = ({ onClose, fetchLead }) => {
  const [formData, setFormData] = useState({
    leadName: "",
    referredBy: "",
    referredByType: "",
    description: "",
    sourceType: "new",
    sourceId: "",
    email: "",
    phone: "",
  });
  const [loading, setLoading] = useState(false);
  const [sources, setSources] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showSourceList, setShowSourceList] = useState(false);
  const backend = import.meta.env.VITE_BACKEND;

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

      if (formData.sourceType === "new") {
        const sourceResponse = await axios.post(
          `${backend}/source/new`,
          {
            name: formData.referredBy,
            email: formData.email,
            phoneNumber: formData.phone,
            sourceType: formData.referredByType,
          },
          {
            headers: {
              Authorization: `Bearer ${JSON.parse(
                localStorage.getItem("token")
              )}`,
            },
          }
        );

        if (sourceResponse.data.status === "Success") {
          formData.sourceId = sourceResponse.data.data.source._id;
        }
      }
      // Now create the lead
      const response = await axios.post(`${backend}/lead-crm/new`, formData, {
        headers: {
          Authorization: `Bearer ${JSON.parse(localStorage.getItem("token"))}`,
        },
      });

      if (response.data.status === "Success") {
        toast.success("Project created successfully! Stay tuned for updates.");
        fetchLead();
        onClose();
      }
    } catch (error) {
      console.error("Error creating project:", error);
      toast.error("Failed to create project. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getSources = async () => {
    try {
      setLoading(true);
      const response = await axios.post(
        `${backend}/source/list`,
        { pageNum: 1, pageSize: 100, filters: {} },
        {
          headers: {
            Authorization: `Bearer ${JSON.parse(
              localStorage.getItem("token")
            )}`,
          },
        }
      );
      if (response.data.status === "Success") {
        setSources(response.data.data.sourceList);
      }
    } catch (error) {
      console.error("Error fetching sources:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getSources();
  }, []);

  const filteredSources = searchTerm
    ? sources.filter((source) =>
        source.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : [];

  const handleSourceSelect = (source) => {
    setFormData((prev) => ({
      ...prev,
      sourceId: source._id,
      referredBy: source.name,
      referredByType: source.sourceType,
      email: source.email || "",
      phone: source.phone || "",
    }));
    setSearchTerm(source.name);
    setShowSourceList(false);
  };

  const handleClickOutside = (e) => {
    if (!e.target.closest(".source-search-container")) {
      setShowSourceList(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-[100]">
      {loading && <LoadingSpinner />}
      <div
        className="bg-gray-900 rounded-lg p-6 w-full max-w-lg border max-h-[95%] overflow-y-scroll border-gray-800"
        style={{
          scrollbarWidth: "none",
        }}
      >
        <h2 className="text-xl font-semibold text-gray-100 mb-4">
          Create New Project
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Lead Name */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Lead Name <span className="text-red-500">*</span>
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

          {/* Source Type */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Source Type
            </label>
            <select
              name="sourceType"
              value={formData.sourceType}
              onChange={(e) => {
                handleChange(e);
                setSearchTerm("");
                setShowSourceList(false);
                if (e.target.value === "new") {
                  setFormData((prev) => ({
                    ...prev,
                    sourceId: "",
                    referredBy: "",
                    referredByType: "",
                    email: "",
                    phone: "",
                  }));
                }
              }}
              className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-2 text-gray-300"
            >
              <option value="new">New Source</option>
              <option value="existing">Existing Source</option>
            </select>
          </div>

          {/* Existing Source Search */}
          {formData.sourceType === "existing" && (
            <div className="relative source-search-container">
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Select Source
              </label>
              <input
                type="text"
                placeholder="Search source by name..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setShowSourceList(true);
                }}
                onFocus={() => setShowSourceList(true)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-100 focus:outline-none focus:border-blue-500"
              />

              {/* Source Dropdown List */}
              {showSourceList && (
                <div className="absolute z-10 mt-1 w-full bg-gray-800 border border-gray-700 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                  {filteredSources.length > 0 ? (
                    filteredSources.map((source) => (
                      <div
                        key={source.id}
                        className={`p-3 cursor-pointer hover:bg-gray-700 ${
                          formData.sourceId === source.id ? "bg-gray-700" : ""
                        }`}
                        onClick={() => handleSourceSelect(source)}
                      >
                        <p className="text-gray-100">{source.name}</p>
                        <p className="text-gray-400 text-xs">
                          {source.email} | {source.phone}
                        </p>
                      </div>
                    ))
                  ) : (
                    <div className="p-3 text-gray-400">
                      {searchTerm
                        ? "No sources found"
                        : "Start typing to search sources"}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
          {formData.sourceType === "new" && (
            <>
              {/* Referred By */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Referred By <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="referredBy"
                  placeholder="Enter the Name"
                  value={formData.referredBy}
                  onChange={handleChange}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-100 focus:outline-none focus:border-blue-500"
                  required
                  disabled={formData.sourceType === "existing"}
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter the Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-100 focus:outline-none focus:border-blue-500"
                  disabled={formData.sourceType === "existing"}
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  placeholder="Enter the Phone Number"
                  onChange={handleChange}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-100 focus:outline-none focus:border-blue-500"
                  disabled={formData.sourceType === "existing"}
                />
              </div>

              {/* Referred By Type */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Referred By Type <span className="text-red-500">*</span>
                </label>
                <select
                  name="referredByType"
                  value={formData.referredByType}
                  onChange={handleChange}
                  className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-2 text-gray-300"
                  required
                  disabled={formData.sourceType === "existing"}
                >
                  <option value="">Select Referred By Type</option>
                  <option value="employee">Employee</option>
                  <option value="client">Client</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
            </>
          )}

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Description <span className="text-red-500">*</span>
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
              disabled={loading}
            >
              {loading ? "Creating..." : "Create Project"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const LeadCRM = () => {
  const [expandedLeadId, setExpandedLeadId] = useState(null);
  const [editingLeadId, setEditingLeadId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [businessAdvisor, setBusinessAdvisor] = useState({});
  const [allLeads, setAllLeads] = useState([]);
  const [loading, setLoading] = useState(false);
  const [createProjectPopup2, setCreateProjectPopup2] = useState(false);
  const [showBulkUpload, setShowBulkUpload] = useState(false);

  const statusFilters = [
    { value: "all", label: "All Leads" },
    { value: "current", label: "Current" },
    { value: "completed", label: "Completed" },
    { value: "lost", label: "Lost" },
    { value: "closed", label: "Closed" },
  ];

  async function getLeads() {
    try {
      setLoading(true);
      const response = await axios.post(
        `${backend}/lead-crm/list`,
        {
          pageNum: 1,
          pageSize: 10,
          filters: {},
        },
        {
          headers: {
            Authorization: `Bearer ${JSON.parse(
              localStorage.getItem("token")
            )}`,
          },
        }
      );
      if (response.data.status === "Success") {
        setAllLeads(response.data.data.leadCRMList);
        setLoading(false);
      }
    } catch (error) {
      console.error("Error fetching leads:", error);
      setLoading(false);
    }
  }

  useEffect(() => {
    getLeads();
  }, []);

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

  useEffect(() => {
    const token = JSON.parse(localStorage.getItem("token"));
    if (token) {
      const decoded = jwtDecode(token);
      if (decoded.role === BUSINESS_ADVISOR) {
        getBusinessAdvisor(decoded.userId);
      }
    }
  }, []);

  const filteredLeads = allLeads?.filter((lead) => {
    const matchesSearch =
      lead.leadName?.toLowerCase().includes(searchQuery?.toLowerCase()) ||
      lead.referredBy?.toLowerCase().includes(searchQuery?.toLowerCase());

    const lastPhaseStatus =
      lead.phases?.length > 0
        ? lead.phases[lead.phases?.length - 1]?.status
        : null;

    const matchesStatus =
      statusFilter === "all" || lastPhaseStatus === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleEditLead = (leadId) => {
    setEditingLeadId(leadId);
  };

  const handleSaveLead = async (updatedLead) => {
    try {
      // 1. First update the lead
      const updateResponse = await axios.post(
        `${backend}/lead-crm/${editingLeadId}/update/v1`,
        updatedLead,
        {
          headers: {
            Authorization: `Bearer ${JSON.parse(
              localStorage.getItem("token")
            )}`,
          },
        }
      );

      if (updateResponse?.data?.status === "Success") {
        await getLeads();
        setEditingLeadId(null);

        // 2. Fetch fresh lead data using GET endpoint
        const freshLeadResponse = await axios.get(
          `${backend}/lead-crm/${editingLeadId}`,
          {
            headers: {
              Authorization: `Bearer ${JSON.parse(
                localStorage.getItem("token")
              )}`,
            },
          }
        );

        const freshLeadData = freshLeadResponse?.data?.data?.leadCRM;

        if (!freshLeadData) {
          console.error("Failed to fetch updated lead data");
          return;
        }

        // 3. Check status using fresh data
        const lastPhaseStatus =
          freshLeadData.phases?.[freshLeadData.phases.length - 1]?.status;

        if (lastPhaseStatus === "closed") {
          const {
            _id,
            business_advisorId,
            leadName,
            totalDealValue,
            sourceId,
          } = freshLeadData;

          // Create params object dynamically
          const params = { leadCRMId: _id, project_name: leadName };
          if (business_advisorId) {
            params.business_advisorId = business_advisorId;
          } else {
            params.sourceId = sourceId;
          }

          // **Check if a project with the same business_advisorId and project_name exists**
          const projectExistsResponse = await axios.get(
            `${backend}/project/check-duplicate`,
            {
              params,
              headers: {
                Authorization: `Bearer ${JSON.parse(
                  localStorage.getItem("token")
                )}`,
              },
            }
          );

          if (projectExistsResponse?.data?.exists) {
            toast.error("Project already exists!");
            return;
          }

          // 4. Create new project if it doesn't exist
          await axios.post(
            `${backend}/project/new`,
            {
              project: {
                leadCRMId: _id,
                project_name: leadName,
                project_price: totalDealValue,
                source_Id: sourceId ? sourceId : null,
                business_advisorId: business_advisorId
                  ? business_advisorId
                  : null,
              },
              leadCRMId: _id,
            },
            {
              headers: {
                Authorization: `Bearer ${JSON.parse(
                  localStorage.getItem("token")
                )}`,
              },
            }
          );

          toast.success("Project created successfully!");
          await getLeads();
        } else {
          toast.success("Lead updated successfully!");
          await getLeads();
        }
      }
    } catch (error) {
      console.error("Error in lead update process:", error);
      if (error.response) {
        console.error("Server responded with:", error.response.data);
      }
    }
  };

  const handleCancelEdit = () => {
    setEditingLeadId(null);
  };

  // const referrerCommissionPercentage = ({
  //   totalDealValue,
  //   referrerCommission,
  // }) => {
  //   return ((referrerCommission / totalDealValue) * 100).toFixed(2);
  // };

  return (
    <div className="min-h-screen bg-[#010916] text-gray-100 w-full">
      {loading && <LoadingSpinner />}
      {createProjectPopup2 && (
        <CreateProjectPopup2
          onClose={() => setCreateProjectPopup2(false)}
          fetchLead={getLeads}
        />
      )}
      {showBulkUpload && (
        <BulkUploadModal
          onClose={() => setShowBulkUpload(false)}
          onSuccess={getLeads}
        />
      )}
      <div className="pt-6 relative z-50">
        <Navbar />
      </div>

      <div className="max-w-7xl mx-auto p-4 sm:p-8 pt-14">
        <h1 className="text-3xl font-bold mb-8 text-center text-blue-400 lg:text-4xl">
          Lead Management System
        </h1>

        {/* Controls Section */}
        <div className="mb-8 grid gap-4 md:grid-cols-4">
          <div className="relative">
            <Search className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search leads..."
              className="w-full pl-10 p-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:border-blue-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="relative">
            <Filter className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
            <select
              className="w-full pl-10 p-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:border-blue-500 appearance-none"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              {statusFilters.map((filter) => (
                <option key={filter.value} value={filter.value}>
                  {filter.label}
                </option>
              ))}
            </select>
          </div>
          <button
            className="px-8 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white cursor-pointer"
            onClick={() => setCreateProjectPopup2(true)}
          >
            Add New Lead
          </button>
          <button
            className="px-8 py-3 rounded-lg bg-blue-600 text-white cursor-pointer"
            onClick={() => setShowBulkUpload(true)}
          >
            Bulk Upload
          </button>
        </div>

        {/* Stats Summary */}
        <div className="my-8 grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gray-700/30 p-4 rounded-lg">
            <p className="text-sm text-gray-400">Total Leads</p>
            <p className="text-2xl font-bold">{allLeads?.length}</p>
          </div>
          <div className="bg-gray-700/30 p-4 rounded-lg">
            <p className="text-sm text-gray-400">Closed Deals</p>
            <p className="text-2xl font-bold text-green-400">
              {
                allLeads.filter((l) =>
                  l.phases?.some((phase) => phase.status === "closed")
                )?.length
              }
            </p>
          </div>
          <div className="bg-gray-700/30 p-4 rounded-lg">
            <p className="text-sm text-gray-400">Lost Deals</p>
            <p className="text-2xl font-bold text-red-400">
              {
                allLeads.filter((l) =>
                  l.phases?.some((phase) => phase.status === "lost")
                )?.length
              }
            </p>
          </div>
          <div className="bg-gray-700/30 p-4 rounded-lg">
            <p className="text-sm text-gray-400">Conversion Rate</p>
            <p className="text-2xl font-bold">
              {(
                (allLeads.filter((l) =>
                  l.phases?.some((phase) => phase.status === "closed")
                )?.length /
                  allLeads?.length) *
                  100 || 0
              ).toFixed(2)}
              %
            </p>
          </div>
        </div>

        {/* All Leads Lists */}
        <div className="space-y-4">
          {filteredLeads?.map((lead) => (
            <div
              key={lead._id}
              className="bg-gray-800 rounded-xl border border-gray-700"
            >
              <div
                className="p-6 cursor-pointer hover:bg-gray-700/30 transition-all"
                onClick={() =>
                  setExpandedLeadId(
                    expandedLeadId === lead?._id ? null : lead?._id
                  )
                }
              >
                <div className="flex flex-col sm:flex-row gap-4 sm:items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-3 h-3 rounded-full ${
                        lead.phases?.length > 0
                          ? lead.phases[lead.phases?.length - 1]?.status ===
                            "completed"
                            ? "bg-green-500"
                            : lead.phases[lead.phases?.length - 1]?.status ===
                              "lost"
                            ? "bg-red-500"
                            : lead.phases[lead.phases?.length - 1]?.status ===
                              "current"
                            ? "bg-yellow-500"
                            : "bg-green-500"
                          : "bg-blue-500"
                      }`}
                    />
                    <div>
                      <h3 className="text-xl font-semibold">
                        {lead?.leadName}
                      </h3>
                      <p className="text-sm text-gray-400 flex items-center gap-2">
                        <User className="w-4 h-4" />
                        Referred by: {lead?.referredBy}
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-between sm:justify-start items-center gap-6">
                    <div className="text-center">
                      <p className="text-sm text-gray-400">Lead Date</p>
                      <p className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {convertUTCtoIST2(lead.created_at)}
                      </p>
                    </div>
                    <ChevronDown
                      className={`w-6 h-6 transition-transform ${
                        expandedLeadId === lead._id ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </div>
              </div>

              {/* Expanded Content */}
              {expandedLeadId === lead._id &&
                (editingLeadId === lead._id ? (
                  <EditLeadForm
                    lead={lead}
                    onSave={handleSaveLead}
                    onCancel={handleCancelEdit}
                  />
                ) : (
                  <div className="p-6 border-t border-gray-700 space-y-6">
                    {/* Progress Bar */}
                    <div className="relative pt-4">
                      <div className="flex justify-between mb-2">
                        <span className="text-sm">Progress</span>
                        <span className="text-sm">
                          Phase {lead?.phases?.length} of 5
                        </span>
                      </div>
                      <div className="h-2 bg-gray-700 rounded-full">
                        <div
                          className={`h-2 ${
                            lead?.phases?.length > 0
                              ? lead.phases[lead.phases?.length - 1]?.status ===
                                "completed"
                                ? "bg-green-500"
                                : lead.phases[lead.phases?.length - 1]
                                    ?.status === "lost"
                                ? "bg-red-500"
                                : lead.phases[lead.phases?.length - 1]
                                    ?.status === "current"
                                ? "bg-yellow-500"
                                : "bg-green-500"
                              : "bg-blue-500"
                          } rounded-full transition-all`}
                          style={{
                            width: `${(lead?.phases?.length / 5) * 100}%`,
                          }}
                        />
                      </div>
                    </div>

                    {/* Phases Timeline */}
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                      {lead?.phases.map((phase) => (
                        <div
                          key={phase?._id}
                          className="relative p-4 bg-gray-700/20 rounded-lg"
                        >
                          <div
                            className={`absolute -top-2 -left-2 w-4 h-4 rounded-full ${
                              phase?.status === "completed" ||
                              phase?.status === "closed"
                                ? "bg-green-500"
                                : phase.status === "current"
                                ? "bg-yellow-500"
                                : "bg-red-600"
                            }`}
                          />
                          <h4 className="font-semibold mb-2">
                            {phase?.phaseTitle}
                          </h4>
                          {phase.date && (
                            <p className="text-sm text-gray-400 flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {convertUTCtoIST2(phase.date)}
                            </p>
                          )}
                          {phase?.status === "completed" && (
                            <p className="text-sm mt-2 flex items-center gap-1 text-green-400">
                              <CheckCircle className="w-5 h-5" /> Completed
                            </p>
                          )}
                          {phase?.status === "current" && (
                            <p className="text-sm mt-2 text-yellow-400">
                              Current Phase
                            </p>
                          )}
                          {phase?.status === "lost" && (
                            <p className="text-sm mt-2 flex items-center gap-1 text-red-400">
                              <XCircle className="w-5 h-5" /> Lost Deal
                            </p>
                          )}
                          {phase?.status === "closed" && (
                            <p className="text-sm mt-2 flex items-center gap-1 text-green-400">
                              <CheckCircle className="w-5 h-5" /> Lead closed
                            </p>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Payment Summary */}
                    {lead?.phases?.some(
                      (phase) => phase?.status === "closed"
                    ) && (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gray-700/30 rounded-lg">
                        <div>
                          <p className="text-sm text-gray-400">
                            Total Deal Value
                          </p>
                          <p className="text-xl font-bold text-green-400">
                            ₹{lead?.totalDealValue || "0"}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-400">Net Revenue</p>
                          <p className="text-xl font-bold text-purple-400">
                            ₹
                            {lead.totalDealValue ||
                              "0"}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Lost Reason */}
                    {lead?.phases?.some(
                      (phase) => phase?.status === "lost"
                    ) && (
                      <div className="p-4 bg-red-900/20 rounded-lg flex items-center gap-3">
                        <XCircle className="w-5 h-5 text-red-400" />
                        <div>
                          <p className="font-semibold">Lost Reason</p>
                          <p className="text-gray-400">
                            {lead?.phases.find(
                              (phase) => phase.status === "lost"
                            )?.lostReason || "No reason provided"}
                          </p>
                        </div>
                      </div>
                    )}

                    <button
                      onClick={() => handleEditLead(lead._id)}
                      className="p-2 bg-blue-500 text-white rounded-lg"
                    >
                      Edit Lead
                    </button>
                  </div>
                ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LeadCRM;

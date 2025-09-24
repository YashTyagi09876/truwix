import React, { useState, useEffect } from "react";
import { ChevronDown, User, Mail, Plus, Trash2 } from "lucide-react";
import Navbar from "../../Navbar";
import axios from "axios";
import { convertUTCtoIST2 } from "../../../Utils/TimeConverter";
import { toast } from "react-toastify";

const ProjectsManagement = () => {
  const [expandedAdvisorId, setExpandedAdvisorId] = useState(null);
  const [expandedProjectId, setExpandedProjectId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [editedPhases, setEditedPhases] = useState([]);
  const [editedStatus, setEditedStatus] = useState("");
  const [projects2, setProjects2] = useState([]);

  const backend = import.meta.env.VITE_BACKEND;

  const STATUS_OPTIONS = ["In_Progress", "completed"];
  const PHASE_OPTIONS = [
    "initial_talks",
    "ba_onboarding",
    "development_start",
    "project_completion",
  ];

  function groupProjectsByAdvisor(projectList) {
    const grouped = {};

    projectList.forEach((project) => {
      // Determine which reference exists
      const advisorData = project.business_advisorId || project.source_Id;
      const advisorType = project.business_advisorId
        ? "business_advisorId"
        : "source_Id";

      if (!advisorData) return; // Skip if no reference exists

      const key = advisorData._id;

      if (!grouped[key]) {
        grouped[key] = {
          advisorType: advisorType,
          advisorDetails: {
            _id: advisorData._id,
            name:
              advisorData.name ||
              `${advisorData.firstName} ${advisorData.lastName}`,
            email: advisorData.email,
            phone: advisorData.phoneNumber || advisorData.phone,
            type: advisorData.sourceType || "business_advisor",
          },
          projects: [],
        };
      }

      grouped[key].projects.push({
        _id: project._id,
        project_name: project.project_name,
        project_status: project.project_status,
        project_price: project.project_price,
        created_at: project.created_at,
        leadCRMId: project.leadCRMId,
        phases: project.phases,
      });
    });

    return Object.values(grouped);
  }

  // Fetch projects
  async function getProjects() {
    try {
      setLoading(true);
      const response = await axios.post(
        `${backend}/project/list`,
        { pageNum: 1, pageSize: 10, filters: {} },
        {
          headers: {
            Authorization: `Bearer ${JSON.parse(
              localStorage.getItem("token")
            )}`,
          },
        }
      );
      if (response.data.status === "Success") {
        setProjects2(response.data.data.projectList);
        const processedData = groupProjectsByAdvisor(
          response.data.data.projectList
        );
        setProjects(processedData);
      }
    } catch (error) {
      console.error("Error fetching projects:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getProjects();
  }, []);

  // Filter advisors based on search query
  const filteredProjects = projects?.filter((project) => {
    const matchesSearch =
      project.advisorDetails?.name
        ?.toLowerCase()
        .includes(searchQuery?.toLowerCase()) ||
      project.advisorDetails?.email
        ?.toLowerCase()
        .includes(searchQuery?.toLowerCase()) ||
      project._id?.toLowerCase().includes(searchQuery?.toLowerCase()) ||
      project.projects?.some(
        (p) =>
          p.project_name?.toLowerCase().includes(searchQuery?.toLowerCase()) ||
          p._id?.toLowerCase().includes(searchQuery?.toLowerCase())
      );

    return matchesSearch;
  });

  const addPhase = () => {
    setEditedPhases([
      ...editedPhases,
      {
        phaseName: PHASE_OPTIONS[0],
        phaseDate: new Date().toISOString().split("T")[0],
        payment: [],
      },
    ]);
  };

  const deletePhase = (index) => {
    const updated = editedPhases.filter((_, i) => i !== index);
    setEditedPhases(updated);
  };

  // Payment management functions
  const addPayment = (phaseIndex) => {
    const updated = [...editedPhases];
    updated[phaseIndex].payment.push({
      amount: 0,
      date: new Date().toISOString().split("T")[0],
    });
    setEditedPhases(updated);
  };

  const deletePayment = (phaseIndex, paymentIndex) => {
    const updated = [...editedPhases];
    updated[phaseIndex].payment.splice(paymentIndex, 1);
    setEditedPhases(updated);
  };

  // Handlers
  const handlePhaseChange = (index, field, value) => {
    const updated = [...editedPhases];
    updated[index][field] = value;
    setEditedPhases(updated);
  };

  const handlePaymentChange = (phaseIndex, paymentIndex, field, value) => {
    const updated = [...editedPhases];

    updated[phaseIndex].payment[paymentIndex][field] =
      field === "amount" ? (value === "" ? "" : Number(value)) : value;

    setEditedPhases(updated);
  };

  // Project editing
  const startEditing = (project) => {
    setEditingProject(project._id);
    setEditedStatus(project.project_status);
    setEditedPhases(
      project.phases.map((p) => ({
        ...p,
        payment: p.payment || [],
      }))
    );
  };

  const saveProjectChanges = async (projectId) => {
    try {
      await axios.post(
        `${backend}/project/${projectId}/update`,
        { project: { project_status: editedStatus, phases: editedPhases } },
        {
          headers: {
            Authorization: `Bearer ${JSON.parse(
              localStorage.getItem("token")
            )}`,
          },
        }
      );
      await getProjects();
      toast.success("Project updated successfully!");
      cancelEditing();
    } catch (error) {
      console.error("Error updating project:", error);
    }
  };

  const cancelEditing = () => {
    setEditingProject(null);
    setEditedPhases([]);
    setEditedStatus("");
  };

  const toggleAdvisor = (advisorId) => {
    setExpandedAdvisorId(expandedAdvisorId === advisorId ? null : advisorId);
  };

  const toggleProject = (id) => {
    setExpandedProjectId(expandedProjectId === id ? null : id);
  };

  // Calculate statistics
  const totalRevenue = projects.reduce((total, project) => {
    return (
      total +
      (project.projects || []).reduce((projectTotal, subProject) => {
        return (
          projectTotal +
          (subProject.phases || []).reduce((phaseTotal, phase) => {
            return (
              phaseTotal +
              (phase.payment || []).reduce((paymentTotal, payment) => {
                return paymentTotal + (payment.amount || 0);
              }, 0)
            );
          }, 0)
        );
      }, 0)
    );
  }, 0);

  return (
    <div className="min-h-screen bg-[#010916] text-gray-100 w-full">
      <div className="pt-6 relative z-50">
        <Navbar />
      </div>
      <div className="max-w-7xl mx-auto p-4 sm:p-8 pt-10">
        <h1 className="text-3xl font-bold mb-8 text-center text-blue-400 lg:text-4xl">
          Projects Management
        </h1>

        {/* Search Bar */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Search by advisor name, project name or ID..."
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:border-blue-500"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-gray-700/30 p-4 rounded-lg">
            <p className="text-sm text-gray-400">Total Revenue</p>
            <p className="text-xl font-bold text-green-400">₹{totalRevenue}</p>
          </div>
          <div className="bg-gray-700/30 p-4 rounded-lg">
            <p className="text-sm text-gray-400">Active Projects</p>
            <p className="text-xl font-bold text-blue-400">
              {
                projects2.filter(
                  (project) =>
                    project.project_status === "IN_PROGRESS" ||
                    project.project_status === "In_Progress"
                ).length
              }
            </p>
          </div>
          <div className="bg-gray-700/30 p-4 rounded-lg">
            <p className="text-sm text-gray-400">Completed Projects</p>
            <p className="text-xl font-bold text-purple-400">
              {
                projects2.filter(
                  (project) =>
                    project.project_status === "COMPLETED" ||
                    project.project_status === "completed"
                ).length
              }
            </p>
          </div>
        </div>

        {/* Advisors List */}
        <div className="space-y-4">
          {filteredProjects.map((advisor) => (
            <div
              key={advisor.advisorDetails._id}
              className="bg-gray-800 rounded-xl border border-gray-700"
            >
              {/* Advisor Header */}
              <div
                className="p-6 cursor-pointer hover:bg-gray-700/30 transition-all"
                onClick={() => toggleAdvisor(advisor.advisorDetails._id)}
              >
                <div className="flex flex-col sm:flex-row sm:gap-0 gap-5 sm:items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-900/20 rounded-lg">
                      <User className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <span className="flex gap-2 items-center">
                        <h3 className="text-xl font-semibold">
                          {advisor.advisorDetails.name}
                        </h3>
                        <h1>({advisor.advisorDetails.type})</h1>
                      </span>

                      <p className="text-sm text-gray-400 flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        {advisor.advisorDetails.email}
                      </p>
                    </div>
                  </div>
                  <div className="flex justify-between sm:justify-start items-center gap-4">
                    <div className="text-center">
                      <p className="text-sm text-gray-400">Total Projects</p>
                      <p className="text-xl font-bold text-purple-400">
                        {advisor.projects.length}
                      </p>
                    </div>
                    <ChevronDown
                      className={`w-6 h-6 transition-transform ${expandedAdvisorId === advisor.advisorDetails._id
                        ? "rotate-180"
                        : ""
                        }`}
                    />
                  </div>
                </div>
              </div>

              {/* Advisor Details */}
              {expandedAdvisorId === advisor.advisorDetails._id && (
                <div className="p-6 border-t border-gray-700">
                  <div className="space-y-4">
                    {/* Advisor Statistics */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                      <div className="bg-gray-700/30 p-4 rounded-lg">
                        <p className="text-sm text-gray-400">Total Revenue</p>
                        <p className="text-xl font-bold text-green-400">
                          ₹
                          {advisor.projects.reduce((total, project) => {
                            return (
                              total +
                              (project.phases || []).reduce(
                                (phaseTotal, phase) => {
                                  return (
                                    phaseTotal +
                                    (phase.payment || []).reduce(
                                      (paymentTotal, payment) => {
                                        return (
                                          paymentTotal + (payment.amount || 0)
                                        );
                                      },
                                      0
                                    )
                                  );
                                },
                                0
                              )
                            );
                          }, 0)}
                        </p>
                      </div>
                      <div className="bg-gray-700/30 p-4 rounded-lg">
                        <p className="text-sm text-gray-400">Active Projects</p>
                        <p className="text-xl font-bold text-blue-400">
                          {
                            advisor.projects.filter(
                              (project) =>
                                project.project_status === "IN_PROGRESS" ||
                                project.project_status === "In_Progress"
                            ).length
                          }
                        </p>
                      </div>
                      <div className="bg-gray-700/30 p-4 rounded-lg">
                        <p className="text-sm text-gray-400">
                          Completed Projects
                        </p>
                        <p className="text-xl font-bold text-purple-400">
                          {
                            advisor.projects.filter(
                              (project) =>
                                project.project_status === "COMPLETED" ||
                                project.project_status === "completed"
                            ).length
                          }
                        </p>
                      </div>
                    </div>

                    {/* Projects List */}
                    {advisor.projects.map((project) => {
                      const isEditing = editingProject === project._id;
                      const isExpanded = expandedProjectId === project._id;
                      const currentPhases = isEditing
                        ? editedPhases
                        : project.phases;
                      const totalPayout = currentPhases?.reduce(
                        (total, phase) =>
                          total +
                          phase.payment.reduce(
                            (sum, pay) => sum + (pay.amount || 0),
                            0
                          ),
                        0
                      );

                      return (
                        <div
                          key={project._id}
                          className="bg-gray-700/20 p-4 rounded-lg"
                        >
                          {/* Project Header */}
                          <div className="flex justify-between items-center">
                            <div
                              className="flex items-center gap-4 flex-1 cursor-pointer"
                              onClick={() =>
                                !isEditing && toggleProject(project._id)
                              }
                            >
                              <ChevronDown
                                className={`w-5 h-5 transition-transform ${isExpanded ? "rotate-180" : ""
                                  }`}
                              />
                              <div>
                                <h4 className="font-semibold">
                                  {project.project_name}
                                </h4>
                                <p
                                  className={`text-sm ${project.project_status === "completed"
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
                              {!isEditing ? (
                                <button
                                  onClick={() => startEditing(project)}
                                  className="px-8 py-2 bg-[#00c950] rounded-md"
                                >
                                  Add New Phases
                                </button>
                              ) : (
                                <div className="flex gap-2">
                                  <button
                                    onClick={() =>
                                      saveProjectChanges(project._id)
                                    }
                                    className="p-2 bg-green-500 rounded-lg"
                                  >
                                    Save
                                  </button>
                                  <button
                                    onClick={cancelEditing}
                                    className="p-2 bg-gray-500 rounded-lg"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Project Editing Form */}
                          {isEditing && (
                            <div className="mb-4">
                              <label className="block text-sm text-gray-400 mb-2">
                                Project Status
                              </label>
                              <select
                                value={editedStatus}
                                onChange={(e) =>
                                  setEditedStatus(e.target.value)
                                }
                                className="w-full p-2 rounded-lg bg-gray-800 border border-gray-700 uppercase"
                              >
                                {STATUS_OPTIONS.map((option) => (
                                  <option
                                    key={option}
                                    value={option}
                                    className="uppercase"
                                  >
                                    {option.replace("_", " ")}
                                  </option>
                                ))}
                              </select>
                            </div>
                          )}

                          {/* Project Details */}
                          {(isExpanded || isEditing) && (
                            <div className="space-y-3 mt-4">
                              {/* Phases and Payments */}
                              {currentPhases?.map((phase, phaseIndex) => (
                                <div
                                  key={phaseIndex}
                                  className="p-3 bg-gray-800 rounded-lg"
                                >
                                  {isEditing ? (
                                    <>
                                      <select
                                        value={phase.phaseName}
                                        onChange={(e) =>
                                          handlePhaseChange(
                                            phaseIndex,
                                            "phaseName",
                                            e.target.value
                                          )
                                        }
                                        className="w-full p-2 mb-2 bg-gray-700 rounded-lg uppercase"
                                      >
                                        {PHASE_OPTIONS.map((opt) => (
                                          <option
                                            key={opt}
                                            value={opt}
                                            className="uppercase"
                                          >
                                            {opt.replace(/_/g, " ")}
                                          </option>
                                        ))}
                                      </select>
                                      <input
                                        type="datetime-local"
                                        value={
                                          phase.phaseDate
                                            ? phase.phaseDate.slice(0, 16)
                                            : ""
                                        }
                                        onChange={(e) =>
                                          handlePhaseChange(
                                            phaseIndex,
                                            "phaseDate",
                                            e.target.value
                                          )
                                        }
                                        className="w-full p-2 mb-4 bg-gray-700 rounded-lg"
                                      />
                                      <textarea
                                        type="text"
                                        value={
                                          phase.description
                                            ? phase.description
                                            : ""
                                        }
                                        placeholder="Phase Description"
                                        onChange={(e) =>
                                          handlePhaseChange(
                                            phaseIndex,
                                            "description",
                                            e.target.value
                                          )
                                        }
                                        className="w-full p-2 mb-4 bg-gray-700 rounded-lg h-20 resize-none"
                                      />

                                      <div className="space-y-2 mb-4">
                                        {phase.payment.map(
                                          (payment, paymentIndex) => (
                                            <div
                                              key={paymentIndex}
                                              className="flex gap-2 items-center"
                                            >
                                              <input
                                                type="number"
                                                value={
                                                  payment.amount === ""
                                                    ? ""
                                                    : payment.amount
                                                } // Ensure empty input works
                                                onChange={(e) =>
                                                  handlePaymentChange(
                                                    phaseIndex,
                                                    paymentIndex,
                                                    "amount",
                                                    e.target.value
                                                  )
                                                }
                                                className="w-1/2 p-2 bg-gray-600 rounded-lg"
                                                placeholder="Amount"
                                              />
                                              <input
                                                type="number"
                                                onWheel={(e) => e.target.blur()}
                                                value={
                                                  payment.referredComissionPercentage === ""
                                                    ? ""
                                                    : payment.referredComissionPercentage
                                                } // Ensure empty input works
                                                onChange={(e) =>
                                                  handlePaymentChange(
                                                    phaseIndex,
                                                    paymentIndex,
                                                    "referredComissionPercentage",
                                                    e.target.value
                                                  )
                                                }
                                                className="w-1/2 p-2 bg-gray-600 rounded-lg"
                                                placeholder="Enter Referred Comission %"
                                              />
                                              <input
                                                type="datetime-local"
                                                value={
                                                  payment.date
                                                    ? payment.date.slice(0, 16)
                                                    : ""
                                                }
                                                onChange={(e) =>
                                                  handlePaymentChange(
                                                    phaseIndex,
                                                    paymentIndex,
                                                    "date",
                                                    e.target.value
                                                  )
                                                }
                                                className="w-1/2 p-2 bg-gray-600 rounded-lg"
                                              />

                                              <Trash2
                                                className="text-red-500 cursor-pointer"
                                                onClick={() =>
                                                  deletePayment(
                                                    phaseIndex,
                                                    paymentIndex
                                                  )
                                                }
                                              />
                                            </div>
                                          )
                                        )}
                                        <button
                                          onClick={() => addPayment(phaseIndex)}
                                          className="flex items-center gap-1 text-blue-400"
                                        >
                                          <Plus size={16} /> Add Payment
                                        </button>
                                      </div>
                                      <button
                                        onClick={() => deletePhase(phaseIndex)}
                                        className="text-red-500 flex items-center gap-1"
                                      >
                                        <Trash2 size={16} /> Delete Phase
                                      </button>
                                    </>
                                  ) : (
                                    <div className="flex flex-col gap-2">
                                      <div className="flex justify-between items-center">
                                        <div className="flex items-center gap-2">
                                          <div>
                                            <span className="w-2 h-2 bg-green-500 rounded-full inline-block mr-2"></span>
                                          </div>
                                          <div>
                                            <p className="font-medium uppercase">
                                              {phase.phaseName.replace(
                                                /_/g,
                                                " "
                                              )}
                                            </p>
                                            <p className="text-sm text-gray-400">
                                              {convertUTCtoIST2(
                                                phase.phaseDate
                                              )}
                                            </p>
                                          </div>
                                        </div>
                                        <div className="flex flex-col gap-4 h-auto ">
                                          <div className="flex items-center gap-4">
                                            {phase.phaseName !==
                                              "INITIAL_TALKS" &&
                                              phase.phaseName !==
                                              "initial_talks" && (
                                                <p className="text-sm text-green-500">
                                                  Rs.{" "}
                                                  {phase.payment.length > 1
                                                    ? phase.payment.reduce(
                                                      (total, pay) =>
                                                        total +
                                                        (pay.amount || 0),
                                                      0
                                                    )
                                                    : phase.payment[0]?.amount}
                                                </p>
                                              )}
                                            <p className="text-sm text-gray-400">
                                              Phase {phaseIndex + 1}
                                            </p>
                                          </div>
                                        </div>
                                      </div>
                                      <div>
                                        <p className="text-sm sm:text-base" style={{ whiteSpace: "pre-wrap" }}>{phase.description}</p>
                                      </div>
                                      <div className="w-full flex gap-4">
                                        <div className="border-r border-gray-400"></div>
                                        <div className="w-full">
                                          {phase.payment.length > 1 && (
                                            <div className="w-full flex flex-col gap-2">
                                              <span>Installments</span>
                                              {phase.payment.map(
                                                (pay, index) => (
                                                  <div
                                                    key={index}
                                                    className="w-full flex items-center justify-between  bg-[#364153] p-3 rounded-lg"
                                                  >
                                                    <div className="flex items-center gap-2">
                                                      <span className="text-green-500">
                                                        ●
                                                      </span>
                                                      <div className="flex flex-col">
                                                        <div className="w-full rounded-lg p-4">
                                                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                                            <div className="space-y-1">
                                                              <label className="text-xs text-gray-400">Total Amount</label>
                                                              <p className="text-sm font-medium text-green-400">
                                                                ₹{pay.amount}
                                                              </p>
                                                            </div>

                                                            <div className="space-y-1">
                                                              <label className="text-xs text-gray-400">Commission</label>
                                                              <p className="text-sm font-medium text-blue-400">
                                                                {pay.referredComissionPercentage}%
                                                              </p>
                                                            </div>

                                                            <div className="space-y-1">
                                                              <label className="text-xs text-gray-400">Net Amount</label>
                                                              <p className="text-sm font-medium text-purple-400">
                                                                ₹{pay.amount - (pay.amount * (pay.referredComissionPercentage / 100))}
                                                              </p>
                                                            </div>

                                                            <div className="space-y-1">
                                                              <label className="text-xs text-gray-400">Advisor Earnings</label>
                                                              <p className="text-sm font-medium text-teal-400">
                                                                ₹{(pay.amount * (pay.referredComissionPercentage / 100))}
                                                              </p>
                                                            </div>
                                                          </div>
                                                        </div>
                                                        <p className="text-xs text-gray-400">
                                                          {convertUTCtoIST2(
                                                            pay.date
                                                          )}
                                                        </p>
                                                      </div>
                                                    </div>
                                                    <p className="text-sm text-green-400">
                                                      paid
                                                    </p>
                                                  </div>
                                                )
                                              )}
                                            </div>
                                          )}
                                        </div>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              ))}

                              {isEditing && (
                                <button
                                  onClick={addPhase}
                                  className="w-full p-2 bg-green-500/20 text-green-400 rounded-lg"
                                >
                                  Add New Phase
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectsManagement;

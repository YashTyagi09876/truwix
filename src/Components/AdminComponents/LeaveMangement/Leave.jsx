import React, { useState } from "react";
import Navbar from "../../Navbar";
import Footer from "../../Footer";
import LeaveModal from "../LeaveMangement/LeaveModel"; // 👉 Import the modal

const leavesData = [
  { id: 1, empId: "Aftab@1103", name: "Aftab", leaveType: "Sick Leave", department: "Logistic", days: 4, status: "Approved" },
  { id: 2, empId: "Aftab@1103", name: "Aftab", leaveType: "Casual Leave", department: "Logistic", days: 1, status: "Approved" },
  { id: 3, empId: "Aftab@1103", name: "Aftab", leaveType: "Sick Leave", department: "Database", days: 1, status: "Rejected" },
  { id: 4, empId: "Aftab@1103", name: "Aftab", leaveType: "Annual Leave", department: "Database", days: 2, status: "Rejected" },
  { id: 5, empId: "Aftab@1103", name: "Aftab", leaveType: "Casual Leave", department: "Database", days: 2, status: "Pending" },
  { id: 6, empId: "Aftab@1103", name: "Aftab", leaveType: "Casual Leave", department: "Database", days: 2, status: "Pending" },
];

const LeaveTable = () => {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [selectedLeave, setSelectedLeave] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (leave) => {
    setSelectedLeave(leave);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedLeave(null);
    setIsModalOpen(false);
  };

  const filteredLeaves = leavesData.filter(leave => {
    return (
      leave.empId.toLowerCase().includes(search.toLowerCase()) &&
      (filterStatus ? leave.status === filterStatus : true)
    );
  });

  return (
    <div className="w-full h-auto bg-black">
      <div className="pt-6 relative z-50">
        <Navbar />
      </div>

      <div className="md:w-[80%] w-full mx-auto mt-10">
        <h1 className="text-2xl font-bold mb-4 text-white">Manage Leaves</h1>

        <div className="flex gap-4 my-8 justify-between">
          <input
            type="text"
            placeholder="Search By Emp ID"
            className="border p-2 rounded w-60 text-white bg-transparent border-white"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="flex gap-2 items-end justify-end">
            {["Pending", "Approved", "Rejected"].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(filterStatus === status ? "" : status)}
                className={`px-4 py-2 rounded ${
                  filterStatus === status ? "bg-blue-600 text-white" : "bg-gray-200"
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <div className="my-6 w-[95%] mx-auto overflow-x-auto">
          <div className="bg-[#1e2939] rounded-lg overflow-hidden px-6 py-2">
            <table className="text-white w-full">
              <thead>
                <tr className="bg-[#1e2939]">
                  <th className="text-left py-2 px-4">S No</th>
                  <th className="text-left py-2 px-4">Emp ID</th>
                  <th className="text-left py-2 px-4">Name</th>
                  <th className="text-left py-2 px-4">Leave Type</th>
                  <th className="text-left py-2 px-4">Department</th>
                  <th className="text-left py-2 px-4">Days</th>
                  
                  <th className="text-left py-2 px-4">Status</th>
                  <th className="text-left py-2 px-4">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeaves.map((leave, index) => (
                  <tr key={leave.id} className="border-t border-gray-700">
                    <td className="py-4 px-4">{index + 1}</td>
                    <td className="py-4 px-4">{leave.empId}</td>
                    <td className="py-4 px-4">{leave.name}</td>
                    <td className="py-4 px-4">{leave.leaveType}</td>
                    <td className="py-4 px-4">{leave.department}</td>
                    <td className="py-4 px-4">{leave.days}</td>
                    <td className="py-4 px-4">{leave.status}</td>
                    <td className="py-4 px-4">
                      <button
                        className="bg-green-500 text-white px-3 py-1 rounded"
                        onClick={() => openModal(leave)}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredLeaves.length === 0 && (
            <p className="text-center text-gray-500 mt-4">No records found.</p>
          )}
        </div>
      </div>

      {/* 👉 Render the modal here */}
      {isModalOpen && (
        <LeaveModal leave={selectedLeave} onClose={closeModal} />
      )}

      <Footer />
    </div>
  );
};

export default LeaveTable;

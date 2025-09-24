import React from "react";
import aftab from "../../../assets/aftab1.png";

const LeaveModal = ({ leave, onClose }) => {
  if (!leave) return null;

  const leaveDetails = [
    { label: "Name", value: leave.name },
    { label: "Employee ID", value: leave.empId },
    { label: "Leave Type", value: leave.leaveType },
    { label: "Reason", value: leave.reason || "Not provided" },
    { label: "Department", value: leave.department },
    { label: "Start Date", value: leave.startDate || "N/A" },
    { label: "End Date", value: leave.endDate || "N/A" },
    {
      label: "Status",
      value: (
        <span
          className={`font-bold ${
            leave.status === "Approved"
              ? "text-green-600"
              : leave.status === "Rejected"
              ? "text-red-600"
              : "text-yellow-500"
          }`}
        >
          {leave.status}
        </span>
      ),
    },
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-full md:w-[50%] p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-6 text-gray-600 hover:text-black text-xl"
        >
          ✕
        </button>
        <h2 className="text-xl font-semibold text-center mb-4"> Truwix Leave Details</h2>
        <div className="flex items-center justify-evenly gap-10">
          <div className="flex items-center justify-center mb-4">
            <img
              src={aftab}
              alt="User"
              className="rounded-full w-36 h-36"
            />
          </div>
          <div className="text-sm space-y-2 p-4">
            {leaveDetails.map((item, idx) => (
              <p key={idx} >
                <strong>{item.label}:</strong> {item.value}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeaveModal;

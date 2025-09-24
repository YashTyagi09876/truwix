import React, { useState } from "react";
import Navbar from "../../Navbar";
import Footer from "../../Footer";

const attendanceData = [
  {
    date: "14 Jan 2024",
    checkIn: "09:00 AM",
    status: "Present",
    checkOut: "06:45 PM",
    break: "30 Min",
    late: "32 Min",
    overtime: "wfh",
    productionHours: 8.55,
  },
  {
    date: "21 Jan 2024",
    checkIn: "09:00 AM",
    status: "Present",
    checkOut: "06:12 PM",
    break: "20 Min",
    late: "-",
    overtime: "half day",
    productionHours: 7.54,
  },
  {
    date: "20 Feb 2024",
    checkIn: "09:00 AM",
    status: "Present",
    checkOut: "06:13 PM",
    break: "50 Min",
    late: "-",
    overtime: "-",
    productionHours: 8.45,
  },
  {
    date: "06 Jul 2024",
    checkIn: "09:00 AM",
    status: "Present",
    checkOut: "07:13 PM",
    break: "32 Min",
    late: "-",
    overtime: "-",
    productionHours: 9.15,
  },
  {
    date: "02 Sep 2024",
    checkIn: "09:00 AM",
    status: "Present",
    checkOut: "09:17 PM",
    break: "14 Min",
    late: "12 Min",
    overtime: "-",
    productionHours: 8.35,
  },
  {
    date: "02 Sep 2024",
    checkIn: "09:00 AM",
    status: "Absent",
    checkOut: "09:17 PM",
    break: "14 Min",
    late: "12 Min",
    overtime: "-",
    productionHours: 8.35,
  },
];

const detailOptions = ["All", "Only Late", "Only Overtime"];

const EmployeeAttendance = () => {
  const [selectedDetail, setSelectedDetail] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("Select Status");

  const filteredData = attendanceData.filter((entry) => {
    const matchDetail =
      selectedDetail === "Only Late"
        ? entry.late !== "-"
        : selectedDetail === "Only Overtime"
        ? entry.overtime !== "-"
        : true;

    const matchStatus =
      selectedStatus === "Select Status"
        ? true
        : entry.status === selectedStatus;

    return matchDetail && matchStatus;
  });

  return (
    <div className="w-full bg-black h-auto">
      <div className="pt-6 relative z-50">
        <Navbar />
      </div>
      <div className="bg-[#1e2939] text-white w-[80%] rounded shadow-md mx-auto p-4 my-10">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <h2 className="text-xl font-semibold">Employee Attendance</h2>

          <div className="flex flex-wrap items-center gap-3">
            {/* Status Filter */}
            <select
              className="border rounded px-3 py-2 text-sm bg-[#1e2939] text-white"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
            >
              <option>Select Status</option>
              <option>Present</option>
              <option>Absent</option>
            </select>

            {/* Sorting Placeholder (Non-functional) */}
            <select className="border rounded px-3 py-2 text-sm bg-[#1e2939] text-white">
              <option>Sort By</option>
              <option>All</option>
              <option>Half Day</option>
              <option>WFH</option>
              <option>Today</option>
              <option>Last 7 Days</option>
              <option>Last Month</option>
            </select>

            {/* Detail Filter */}
            <select
              className="border rounded px-3 py-2 text-sm"
              value={selectedDetail}
              onChange={(e) => setSelectedDetail(e.target.value)}
            >
              {detailOptions.map((option, index) => (
                <option key={index} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Attendance Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm text-left">
            <thead className="bg-[#1e2939] text-white">
              <tr>
                <th className="p-3">Date</th>
                <th className="p-3">Check In</th>
                <th className="p-3">Status</th>
                <th className="p-3">Check Out</th>
                <th className="p-3">Break</th>
                <th className="p-3">Late</th>
                <th className="p-3">Work Mode</th>
                <th className="p-3">Production Hours</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.length > 0 ? (
                filteredData.map((entry, idx) => (
                  <tr key={idx} className="border-t hover:bg-gray-700">
                    <td className="p-3">{entry.date}</td>
                    <td className="p-3">{entry.checkIn}</td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-1 rounded text-xs font-semibold ${
                          entry.status === "Present"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        ● {entry.status}
                      </span>
                    </td>
                    <td className="p-3">{entry.checkOut}</td>
                    <td className="p-3">{entry.break}</td>
                    <td className="p-3">{entry.late}</td>
                    <td className="p-3">{entry.overtime}</td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-1 rounded text-xs font-semibold flex items-center gap-1 w-fit ${
                          entry.productionHours >= 9
                            ? "bg-blue-100 text-blue-700"
                            : entry.productionHours >= 8
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        ⏱ {entry.productionHours} Hrs
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="text-center text-gray-500 py-4">
                    No records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default EmployeeAttendance;

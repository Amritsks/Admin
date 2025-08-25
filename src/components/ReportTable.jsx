// src/components/ReportTable.jsx
import React from "react";

export default function ReportTable({ reports }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4">
      <h2 className="text-2xl font-semibold mb-4">Reports</h2>
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-4 py-2">ID</th>
            <th className="border px-4 py-2">Location</th>
            <th className="border px-4 py-2">Status</th>
            <th className="border px-4 py-2">Description</th>
            <th className="border px-4 py-2">Date</th>
          </tr>
        </thead>
        <tbody>
          {reports.map((report) => (
            <tr key={report.id}>
              <td className="border px-4 py-2">{report.id}</td>
              <td className="border px-4 py-2">{report.location}</td>
              <td className="border px-4 py-2">{report.status}</td>
              <td className="border px-4 py-2">{report.description}</td>
              <td className="border px-4 py-2">{report.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// src/components/ReportChart.jsx
import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function ReportChart({ reports }) {
  // Count number of reports by status
  const statusCount = reports.reduce((acc, report) => {
    acc[report.status] = (acc[report.status] || 0) + 1;
    return acc;
  }, {});

  const data = {
    labels: Object.keys(statusCount),
    datasets: [
      {
        label: "Number of Reports",
        data: Object.values(statusCount),
        backgroundColor: "rgba(59, 130, 246, 0.7)", // Tailwind blue-500
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: "Billboard Reports Summary",
        font: {
          size: 18,
        },
      },
    },
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-4 my-6">
      <Bar data={data} options={options} />
    </div>
  );
}

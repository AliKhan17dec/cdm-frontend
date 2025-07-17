"use client"

import { useState } from "react";

const Dashboard = () => {
  // State for dynamic data
  const [data, setData] = useState({
    totalListings: 12452,
    totalUsers: 10125,
    leads: 12452,
    revenue: 5000,
    listingsCreated: 2000,
    leadsSubmitted: 2000,
    vehicleSales: 141528,
    salesPercentage: 92.9,
  });

  // Example function to update state
  const updateData = () => {
    setData((prevData) => ({
      ...prevData,
      totalListings: prevData.totalListings + 100,
      revenue: prevData.revenue + 500,
    }));
  };

  return (
    <div>
      {/* Button to update data */}
      <button onClick={updateData}>Update Data</button>

      {/* Dashboard Content */}
      <div className="grid grid-cols-4 gap-6">
        {/* Total Listings */}
        <div className="bg-[#F8F8F8] p-6 rounded-lg shadow-sm">
          <h3 className="text-[16px] font-medium text-black mb-2">Total Listings</h3>
          <div className="text-4xl font-extrabold text-slate-800 mb-2">{data.totalListings}</div>
          <div className="text-sm text-black">New listing this month</div>
        </div>

        {/* Total Users */}
        <div className="bg-[#F8F8F8] p-6 rounded-lg shadow-sm">
          <h3 className="text-[16px] font-medium text-black mb-2">Total Users</h3>
          <div className="text-4xl font-extrabold text-slate-800 mb-2">{data.totalUsers}</div>
          <div className="text-sm text-black">Active users this month</div>
        </div>

        {/* Leads */}
        <div className="bg-[#F8F8F8] p-6 rounded-lg shadow-sm">
          <h3 className="text-[16px] font-medium text-black mb-2">Leads</h3>
          <div className="text-4xl font-extrabold text-slate-800 mb-2">{data.leads}</div>
          <div className="text-sm text-black">Active users this month</div>
        </div>

        {/* Revenue */}
        <div className="bg-[#F8F8F8] p-6 rounded-lg shadow-sm">
          <h3 className="text-[16px] font-medium text-black mb-2">Revenue</h3>
          <div className="text-4xl font-extrabold text-slate-800 mb-2">${data.revenue}</div>
          <div className="text-sm text-black">Revenue of this month</div>
        </div>
      </div>

      {/* More Dashboard Content */}
      <div className="grid grid-cols-3 gap-6 mt-6">
        {/* Listings Created Chart */}
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-[16px] font-medium text-black mb-2">Listings Created</h3>
              <div className="text-4xl font-extrabold text-slate-800 mb-2">{data.listingsCreated}+</div>
            </div>
            <div className="text-sm text-black">40.8%</div>
          </div>
          <div className="h-32 relative">
            <svg viewBox="0 0 300 120" className="w-full h-full">
              <defs>
                <linearGradient id="purpleGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.1" />
                </linearGradient>
              </defs>
              <path
                d="M0,100 Q50,80 100,60 T200,40 T300,20 L300,120 L0,120 Z"
                fill="url(#purpleGradient)"
                stroke="#8b5cf6"
                strokeWidth="2"
              />
            </svg>
          </div>
        </div>

        {/* Leads Submitted Chart */}
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-[16px] font-medium text-black mb-2">Leads Submitted</h3>
              <div className="text-4xl font-extrabold text-slate-800 mb-2">{data.leadsSubmitted}+</div>
            </div>
            <div className="text-sm text-black">40.8%</div>
          </div>
          <div className="h-32 relative">
            <svg viewBox="0 0 300 120" className="w-full h-full">
              <path
                d="M0,80 Q75,60 150,70 T300,50"
                fill="none"
                stroke="#fbbf24"
                strokeWidth="3"
              />
              <circle cx="300" cy="50" r="4" fill="#fbbf24" />
            </svg>
            <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-gray-400">
              <span>5</span>
              <span>6</span>
              <span>9</span>
              <span>12</span>
              <span>14</span>
              <span>16</span>
            </div>
          </div>
        </div>

        {/* Vehicle Types Chart */}
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-[16px] font-medium text-black mb-2">Vehicle Types</h3>
          <div className="flex items-center justify-center">
            <div className="relative w-32 h-32">
              <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="50" stroke="#e5e7eb" strokeWidth="10" fill="none" />
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  stroke="#06b6d4"
                  strokeWidth="10"
                  fill="none"
                  strokeDasharray={`${data.salesPercentage * 3.14} ${(100 - data.salesPercentage) * 3.14}`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-lg font-bold text-slate-800">{data.vehicleSales}</div>
                <div className="text-xs text-gray-500">Sales (Product)</div>
              </div>
            </div>
          </div>
          <div className="text-center mt-4">
            <span className="text-lg font-bold text-slate-800">{data.salesPercentage}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

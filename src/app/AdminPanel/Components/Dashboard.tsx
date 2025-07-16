"use client";

import Button from "@/components/Button";
import { Search, Bell, MessageSquare } from "lucide-react";
import Image from "next/image";


export default function Dashboard() {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-slate-800 text-white flex flex-col">
        {/* Logo */}
        <div className="p-4 border-b border-slate-700">
     

            <Image
              src="/logo/cdn-logo.png" // Replace with your image path
              alt="Car Deal Marketplace Logo"
              width={202} // Adjust the width as needed
              height={202} // Adjust the height as needed
            />
    
        </div>

        {/* Search */}
        <div className="p-4">
          <div className="relative flex justify-center items-center">
            <Search className="w-4 h-4 absolute left-3  text-gray-400" />
            <input
              placeholder="Search..."
              className="pl-10 bg-slate-700 border-slate-600 text-white placeholder:text-gray-400 rounded-lg py-5"
            />
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4">
          <div className="space-y-1">
            <div className="flex items-center gap-3 px-3 py-2 bg-purple-600 rounded-lg text-white">
              <div className="w-4 h-4 bg-purple-400 rounded"></div>
              <span className="text-sm">Dashboard</span>
            </div>
            <div className="flex items-center gap-3 px-3 py-2 text-gray-300 hover:bg-slate-700 rounded-lg">
              <div className="w-4 h-4 bg-gray-500 rounded"></div>
              <span className="text-sm">Listing Management</span>
            </div>
            <div className="flex items-center gap-3 px-3 py-2 text-gray-300 hover:bg-slate-700 rounded-lg">
              <div className="w-4 h-4 bg-gray-500 rounded"></div>
              <span className="text-sm">User Management</span>
            </div>
            <div className="flex items-center gap-3 px-3 py-2 text-gray-300 hover:bg-slate-700 rounded-lg">
              <div className="w-4 h-4 bg-gray-500 rounded"></div>
              <span className="text-sm">Lease Deal Management</span>
            </div>
            <div className="flex items-center gap-3 px-3 py-2 text-gray-300 hover:bg-slate-700 rounded-lg">
              <div className="w-4 h-4 bg-gray-500 rounded"></div>
              <span className="text-sm">Contact Management</span>
            </div>
            <div className="flex items-center gap-3 px-3 py-2 text-gray-300 hover:bg-slate-700 rounded-lg">
              <div className="w-4 h-4 bg-gray-500 rounded"></div>
              <span className="text-sm">Instant Cash Offers</span>
            </div>
            <div className="flex items-center gap-3 px-3 py-2 text-gray-300 hover:bg-slate-700 rounded-lg">
              <div className="w-4 h-4 bg-gray-500 rounded"></div>
              <span className="text-sm">Dealer Management</span>
            </div>
            <div className="flex items-center gap-3 px-3 py-2 text-gray-300 hover:bg-slate-700 rounded-lg">
              <div className="w-4 h-4 bg-gray-500 rounded"></div>
              <span className="text-sm">Role Management</span>
            </div>
            <div className="flex items-center gap-3 px-3 py-2 text-gray-300 hover:bg-slate-700 rounded-lg">
              <div className="w-4 h-4 bg-gray-500 rounded"></div>
              <span className="text-sm">Monetization</span>
            </div>
          </div>
        </nav>

        {/* Footer */}
        <div className="p-4 space-y-2 text-xs text-gray-400">
          <div>About</div>
          <div>Privacy & Policy</div>
          <div>Contact</div>
        </div>

        {/* Explore More Button */}
        <div className="p-4">
          <Button className="w-full bg-purple-600 hover:bg-purple-700">
            EXPLORE MORE
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>

            <div className="flex items-center gap-4">
              {/* Time Period Filters */}
              <div className="flex items-center gap-2 text-sm">
                <span className="text-purple-600 font-medium">Yearly</span>
                <span className="text-gray-500">Monthly</span>
                <span className="text-gray-500">Weekly</span>
                <span className="text-gray-500">Daily</span>
              </div>

              {/* Date */}
              <div className="flex items-center gap-2 px-3 py-1 border border-gray-300 rounded">
                <span className="text-sm">May 21, 2021</span>
              </div>

              {/* User Info */}
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-600">
                  Hello, <span className="font-medium">Sandy SS</span>
                </span>
                <MessageSquare className="w-5 h-5 text-gray-400" />
                <div className="relative">
                  <Bell className="w-5 h-5 text-gray-400" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">
                    2
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 p-6 space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-sm font-medium text-gray-600 mb-2">
                Total Listings
              </h3>
              <div className="text-3xl font-bold text-slate-800 mb-1">
                12,452
              </div>
              <div className="text-sm text-gray-500">
                New listing this month
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-sm font-medium text-gray-600 mb-2">
                Total Users
              </h3>
              <div className="text-3xl font-bold text-slate-800 mb-1">
                10,125
              </div>
              <div className="text-sm text-gray-500">
                Active users this month
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-sm font-medium text-gray-600 mb-2">Leads</h3>
              <div className="text-3xl font-bold text-slate-800 mb-1">
                1,2452
              </div>
              <div className="text-sm text-gray-500">
                Active users this month
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-sm font-medium text-gray-600 mb-2">
                Revenue
              </h3>
              <div className="text-3xl font-bold text-slate-800 mb-1">
                $5000
              </div>
              <div className="text-sm text-gray-500">Revenue of this month</div>
            </div>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-3 gap-6">
            {/* Listings Created Chart */}
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-medium text-gray-600">
                    Listings Created
                  </h3>
                  <div className="text-2xl font-bold text-slate-800">2000+</div>
                </div>
                <div className="text-sm text-gray-500">40.8%</div>
              </div>
              <div className="h-32 relative">
                <svg viewBox="0 0 300 120" className="w-full h-full">
                  <defs>
                    <linearGradient
                      id="purpleGradient"
                      x1="0%"
                      y1="0%"
                      x2="0%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.8" />
                      <stop
                        offset="100%"
                        stopColor="#8b5cf6"
                        stopOpacity="0.1"
                      />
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
                  <h3 className="text-sm font-medium text-gray-600">
                    Leads Submitted
                  </h3>
                  <div className="text-2xl font-bold text-slate-800">2000+</div>
                </div>
                <div className="text-sm text-gray-500">40.8%</div>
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
              <h3 className="text-sm font-medium text-gray-600 mb-4">
                Vehicle Types
              </h3>
              <div className="flex items-center justify-center">
                <div className="relative w-32 h-32">
                  <svg
                    className="w-32 h-32 transform -rotate-90"
                    viewBox="0 0 120 120"
                  >
                    <circle
                      cx="60"
                      cy="60"
                      r="50"
                      stroke="#e5e7eb"
                      strokeWidth="10"
                      fill="none"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="50"
                      stroke="#06b6d4"
                      strokeWidth="10"
                      fill="none"
                      strokeDasharray={`${82.9 * 3.14} ${(100 - 82.9) * 3.14}`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="text-lg font-bold text-slate-800">
                      141,528
                    </div>
                    <div className="text-xs text-gray-500">Sales (Product)</div>
                  </div>
                </div>
              </div>
              <div className="text-center mt-4">
                <span className="text-lg font-bold text-slate-800">82.9%</span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

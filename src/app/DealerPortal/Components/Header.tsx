"use client";

import { useEffect, useState } from "react";
import { Bell, MessageSquare } from "lucide-react";
import { getDealerProfile } from "@/lib/api";

const Header = () => {
  const [dealerInfo, setDealerInfo] = useState<{ name?: string; email?: string }>({});

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("dealerToken");

      if (!token) return;

      try {
        const profile = await getDealerProfile(token);
        setDealerInfo(profile); // store full profile
      } catch (error) {
        console.error("Failed to fetch dealer profile:", error);
      }
    };

    fetchProfile();
  }, []);

  const displayName = dealerInfo.name || dealerInfo.email || "Dealer";

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Dealer Portal</h1>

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
              Hello, <span className="font-medium">{displayName}</span>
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
  );
};

export default Header;

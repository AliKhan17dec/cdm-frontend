"use client";
import { useState, useEffect } from "react";
import { Search, ChevronDown } from "lucide-react";
import { MdEdit } from "react-icons/md";
import { RiDeleteBin6Fill } from "react-icons/ri";
import { fetchDealerLeads } from "@/lib/api";

export default function LeadsManagement() {
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [showSortDropdown, setShowSortDropdown] = useState(false);

  useEffect(() => {
    async function loadLeads() {
      try {
        setLoading(true);
        const data = await fetchDealerLeads();
        setLeads(data);
      } catch (err: any) {
        setError(err?.message || "Failed to load leads.");
      } finally {
        setLoading(false);
      }
    }

    loadLeads();
  }, []);

  // Filter leads based on search term
  const filteredLeads = leads
    .filter((lead) => {
      const term = searchTerm.toLowerCase();
      return (
        lead.name.toLowerCase().includes(term) ||
        lead.email.toLowerCase().includes(term) ||
        lead.phone?.toLowerCase().includes(term)
      );
    })
    .sort((a, b) => {
      if (sortOrder === "newest") {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      } else {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
    });

  if (loading) return <div>Loading leads...</div>;
  if (error) return <div className="text-red-500">{error}</div>;

  return (
    <div className="flex-1 p-6">
      {/* Search and Sort */}
      <div className="flex items-center justify-between gap-5 mb-6">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-700 w-4 h-4" />
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name, email, or phone"
            className="pl-10 text-black w-full border-2 border-[#EEEEEE] bg-[#F8F8F8] p-2 rounded-xl"
          />
        </div>

        <div className="relative">
          <button
            onClick={() => setShowSortDropdown(!showSortDropdown)}
            className="flex items-center space-x-2 bg-transparent"
          >
            <span className="text-sm text-black font-bold whitespace-nowrap">
              Sort by: {sortOrder === "newest" ? "Newest" : "Oldest"}
            </span>
            <ChevronDown className="w-4 h-4 text-black font-bold" />
          </button>

          {showSortDropdown && (
            <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-200 rounded shadow-lg z-10">
              <div
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-black"
                onClick={() => {
                  setSortOrder("newest");
                  setShowSortDropdown(false);
                }}
              >
                Newest
              </div>
              <div
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-black"
                onClick={() => {
                  setSortOrder("oldest");
                  setShowSortDropdown(false);
                }}
              >
                Oldest
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Listings Table */}
      <div className="bg-[#F8F8F8] rounded-lg border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">Leads</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#EFF4FA]">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-bold text-[#8F9BB3] uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-bold text-[#8F9BB3] uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-bold text-[#8F9BB3] uppercase tracking-wider">
                  Phone
                </th>
                <th className="px-6 py-3 text-left text-xs font-bold text-[#8F9BB3] uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-bold text-[#8F9BB3] uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-[#F8F8F8] divide-y divide-gray-200">
              {filteredLeads.map((lead) => (
                <tr key={lead.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{lead.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{lead.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{lead.phone}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(lead.createdAt).toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex items-center space-x-2">
                      <button className="p-1">
                        <MdEdit className="w-6 h-6 text-[#444444] hover:text-gray-400" />
                      </button>
                      <button className="p-1">
                        <RiDeleteBin6Fill className="w-6 h-6 text-[#444444] hover:text-red-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredLeads.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-4 text-center text-sm text-gray-500">
                    No leads found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

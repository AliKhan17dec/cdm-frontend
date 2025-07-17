import { Search, ChevronDown } from "lucide-react";
import { MdEdit } from "react-icons/md";
import { RiDeleteBin6Fill } from "react-icons/ri";

export default function ListingManagement() {
  const listings = [
    {
      id: 1,
      vehicle: "2024 Honda Civic",
      seller: "John Doe",
      status: "Active",
      date: "May 21, 2021",
    },
    {
      id: 2,
      vehicle: "2021 Tesla Model S",
      seller: "Jane Smith",
      status: "Sold",
      date: "June 15, 2021",
    },
    {
      id: 3,
      vehicle: "2019 Ford Mustang",
      seller: "Mike Johnson",
      status: "Active",
      date: "July 10, 2021",
    },
    {
      id: 4,
      vehicle: "2020 BMW 3 Series",
      seller: "Sarah Lee",
      status: "Pending",
      date: "August 5, 2021",
    },
    {
      id: 5,
      vehicle: "2022 Audi A4",
      seller: "Robert Brown",
      status: "Active",
      date: "September 12, 2021",
    },
    // Add more listings as needed
  ];

  return (
    <div className="flex-1 p-6">
      {/* Search and Sort */}
      <div className="flex items-center justify-between gap-5 mb-6">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-700 w-4 h-4" />
          <input placeholder="Search" className="pl-10 text-black w-full  border-2 border-[#EEEEEE] bg-[#F8F8F8] p-2 rounded-xl" />
        </div>

        <div className="flex items-center space-x-2">
          <button  className="flex items-center space-x-2 bg-transparent">
            <span className="text-sm text-black font-bold whitespace-nowrap">Sort by</span>
            <ChevronDown className="w-4 h-4 text-black font-bold" />
          </button>
        </div>
      </div>

      {/* Listings Table */}
      <div className="bg-[#F8F8F8] rounded-lg border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">Listings</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#EFF4FA]">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-bold text-[#8F9BB3] uppercase tracking-wider">
                  Vehicle
                </th>
                <th className="px-6 py-3 text-left text-xs font-bold text-[#8F9BB3] uppercase tracking-wider">
                  Seller
                </th>
                <th className="px-6 py-3 text-left text-xs font-bold text-[#8F9BB3] uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-bold text-[#8F9BB3] uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-bold text-[#8F9BB3] uppercase tracking-wider">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="bg-[#F8F8F8] divide-y divide-gray-200">
              {listings.map((listing) => (
                <tr key={listing.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{listing.vehicle}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{listing.seller}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-sm font-semibold rounded-full ${listing.status === "Active" ? "text-[#81C926]" : listing.status === "Sold" ? "text-[#FF5733]" : "text-[#F1C232]"}`}>
                      {listing.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{listing.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex items-center space-x-2">
                      <button  className="p-1">
                        <MdEdit className="w-6 h-6 text-[#444444] hover:text-gray-400" />
                      </button>
                      <button  className="p-1">
                        <RiDeleteBin6Fill className="w-6 h-6 text-[#444444] hover:text-red-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

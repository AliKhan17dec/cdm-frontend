"use client";

import { useState } from "react";
import { Search, ChevronDown } from "lucide-react";
import { MdEdit } from "react-icons/md";
import { RiDeleteBin6Fill } from "react-icons/ri";
import Image from "next/image";

export default function ListingManagement() {
  const [showForm, setShowForm] = useState(false);
  const [mainImage, setMainImage] = useState<string | null>(null);
  const [subImages, setSubImages] = useState<string[]>([]);

  const listings = [
    { id: 1, vehicle: "2024 Honda Civic", seller: "John Doe", status: "Active", date: "May 21, 2021" },
    { id: 2, vehicle: "2021 Tesla Model S", seller: "Jane Smith", status: "Sold", date: "June 15, 2021" },
    { id: 3, vehicle: "2019 Ford Mustang", seller: "Mike Johnson", status: "Active", date: "July 10, 2021" },
    { id: 4, vehicle: "2020 BMW 3 Series", seller: "Sarah Lee", status: "Pending", date: "August 5, 2021" },
    { id: 5, vehicle: "2022 Audi A4", seller: "Robert Brown", status: "Active", date: "September 12, 2021" },
  ];

  const handleMainImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageURL = URL.createObjectURL(file);
      setMainImage(imageURL);
    }
  };

  const handleSubImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setSubImages((prev) => [...prev, url]);
    }
  };

  const removeSubImage = (index: number) => {
    setSubImages((prev) => prev.filter((_, i) => i !== index));
  };

  const removeMainImage = () => {
    if (subImages.length > 0) {
      const [newMain, ...rest] = subImages;
      setMainImage(newMain);
      setSubImages(rest);
    } else {
      setMainImage(null);
    }
  };

  return (
    <div className="flex-1 p-6 space-y-6">
      <div className="flex justify-start">
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-[#7800B0] border-[#7800B0] border hover:bg-transparent text-white hover:text-[#7800B0] font-semibold px-5 py-2 rounded-md text-sm transition-all duration-300"
        >
          + Add New Listing
        </button>
      </div>

      {showForm && (
        <div className="border border-gray-300 rounded-lg p-6 bg-white space-y-4">
          <div className="relative w-full max-w-xs h-48 border border-gray-300 rounded-md flex items-center justify-center overflow-hidden">
            {mainImage ? (
              <>
                <Image
                  src={mainImage}
                  alt="Main Car"
                  fill
                  unoptimized
                  className="object-contain"
                />
                <button
                  onClick={removeMainImage}
                  className="absolute top-2 right-2 bg-white text-black rounded-full w-5 h-5 text-xs font-bold hover:text-red-600 flex items-center justify-center shadow"
                  title="Remove"
                >
                  ×
                </button>
              </>
            ) : (
              <label className="text-gray-400 text-sm cursor-pointer">
                Upload Car Image
                <input
                  type="file"
                  onChange={handleMainImageChange}
                  className="hidden"
                />
              </label>
            )}
          </div>

          {mainImage && (
            <div className="flex flex-wrap gap-3 items-center pt-4">
              {subImages.map((img, idx) => (
                <div
                  key={idx}
                  className="relative w-20 h-20 border border-gray-300 rounded-md overflow-hidden flex items-center justify-center"
                >
                  <Image
                    src={img}
                    alt={`Sub ${idx}`}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                  <button
                    onClick={() => removeSubImage(idx)}
                    className="absolute top-1 right-1 bg-white text-black rounded-full w-4 h-4 text-[10px] font-bold hover:text-red-600 flex items-center justify-center shadow"
                    title="Remove"
                  >
                    ×
                  </button>
                </div>
              ))}
              <label className="w-20 h-20 border border-dashed border-gray-400 rounded-md flex items-center justify-center text-sm text-gray-500 cursor-pointer">
                +
                <input
                  type="file"
                  onChange={handleSubImageChange}
                  className="hidden"
                />
              </label>
            </div>
          )}

          <div className="flex gap-6 items-center pt-2">
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input type="radio" name="condition" className="accent-[#7800B0]" />
              New
            </label>
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input type="radio" name="condition" className="accent-[#7800B0]" />
              Used
            </label>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <input type="text" placeholder="Model" className="border border-gray-300 rounded-md p-2 text-sm text-black" />
            <input type="text" placeholder="Make" className="border border-gray-300 rounded-md p-2 text-sm text-black" />
            <input type="text" placeholder="Body" className="border border-gray-300 rounded-md p-2 text-sm  text-black" />
          </div>

          {/* Submit Button */}
          <div className="pt-4 flex justify-start">
            <button
              className="bg-[#7800B0] text-white font-semibold border-2 px-5 py-2 rounded-md text-sm hover:bg-transparent hover:text-[#7800B0] transition-all"
            >
              Submit Listing
            </button>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between gap-5">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-700 w-4 h-4" />
          <input
            placeholder="Search"
            className="pl-10 text-black w-full border-2 border-[#EEEEEE] bg-[#F8F8F8] p-2 rounded-xl"
          />
        </div>
        <div className="flex items-center space-x-2">
          <button className="flex items-center space-x-2 bg-transparent">
            <span className="text-sm text-black font-bold whitespace-nowrap">Sort by</span>
            <ChevronDown className="w-4 h-4 text-black font-bold" />
          </button>
        </div>
      </div>

      <div className="bg-[#F8F8F8] rounded-lg border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">Listings</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#EFF4FA]">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-bold text-[#8F9BB3] uppercase tracking-wider">Vehicle</th>
                <th className="px-6 py-3 text-left text-xs font-bold text-[#8F9BB3] uppercase tracking-wider">Seller</th>
                <th className="px-6 py-3 text-left text-xs font-bold text-[#8F9BB3] uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-bold text-[#8F9BB3] uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-bold text-[#8F9BB3] uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="bg-[#F8F8F8] divide-y divide-gray-200">
              {listings.map((listing) => (
                <tr key={listing.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{listing.vehicle}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{listing.seller}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-sm font-semibold rounded-full ${
                      listing.status === "Active" ? "text-[#81C926]" :
                      listing.status === "Sold" ? "text-[#FF5733]" :
                      "text-[#F1C232]"
                    }`}>
                      {listing.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{listing.date}</td>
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
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

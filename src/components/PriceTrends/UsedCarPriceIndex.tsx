"use client"

import { useState } from "react"
import Link from "next/link"
import { Calendar } from "lucide-react"

export default function UsedCarPriceIndex() {
  const [startDate, setStartDate] = useState("04/28/2025")
  const [endDate, setEndDate] = useState("04/30/2025")

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8">
      {/* Heading */}
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">Used Car Price Index</h1>
        <div className="w-32 h-1 bg-[#7800B0] mx-auto mb-4"></div>
        <p className="text-gray-600 max-w-3xl mx-auto">
          Want to track used car prices over time? Select a date range and car type to see your favorite vehicles&apos;
          pricing ups and downs.
        </p>
      </div>

      {/* Main content */}
      <div className="mt-12">
        <h2 className="text-xl font-bold text-gray-800 mb-6 text-center">Top Makes</h2>

        <div className="max-w-2xl mx-auto">
          {/* Date range selectors */}
          <div className="flex flex-col md:flex-row justify-center gap-4 mb-6">
            <div className="w-full md:w-1/2">
              <label className="block text-sm text-gray-600 mb-2">Start date (optional)</label>
              <div className="relative">
                <input
                  type="text"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full py-3 px-4 bg-gray-100 rounded-full text-gray-800 focus:outline-none"
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <Calendar className="h-5 w-5 text-[#7800B0]" />
                </div>
              </div>
            </div>

            <div className="w-full md:w-1/2">
              <label className="block text-sm text-gray-600 mb-2">End date (optional)</label>
              <div className="relative">
                <input
                  type="text"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full py-3 px-4 bg-gray-100 rounded-full text-gray-800 focus:outline-none"
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <Calendar className="h-5 w-5 text-[#7800B0]" />
                </div>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
            <button className="bg-[#7800B0] hover:bg-purple-800 text-white py-2 px-8 rounded-full transition-colors">
              Update chart
            </button>
            <button className="bg-white hover:bg-gray-50 text-[#7800B0] py-2 px-8 rounded-full border border-[#7800B0] transition-colors">
              Export
            </button>
          </div>

          {/* Disclaimer */}
          <p className="text-sm text-gray-600 text-center max-w-xl mx-auto">
            By clicking &quot;Export&quot; you agree to use the content for your own personal and non-commercial use in accordance
            with the restrictions and guidelines set forth in our{" "}
            <Link href="#" className="text-[#7800B0] hover:underline">
              Terms of Use
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  )
}

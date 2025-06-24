'use client'
import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";

export default function TestDriveReviewsHero() {
  const [makeOpen, setMakeOpen] = useState(false);
  const [modelOpen, setModelOpen] = useState(false);
  const [yearOpen, setYearOpen] = useState(false);

  return (
    <div className="relative w-full bg-[#EFE3F5]  pt-16">
      {/* Heading Section */}
      <div className="text-center px-4">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Car Shopping The Express Way
        </h2>
        <p className="text-[#626262] text-base sm:text-lg md:text-xl">
          Get full vehicle history and schedule a test drive before heading to the dealer.
        </p>
      </div>

      {/* Search Form Section */}
      <div className="relative z-10 mt-10 max-w-5xl mx-auto w-full px-4">
        <div className="flex flex-col md:flex-row items-center justify-center bg-white shadow-lg overflow-hidden gap-4 p-4 sm:p-2 text-black md:h-[100px]">
          
          {/* Dropdown: Make */}
          <div className="relative flex-1">
            <select
              className="w-full appearance-none px-4 py-3 rounded-full bg-[#F1F1F1] text-sm sm:text-base outline-none"
              onFocus={() => setMakeOpen(true)}
              onBlur={() => setMakeOpen(false)}
            >
              <option>Choose a make</option>
            </select>
            <FiChevronDown
              className={`absolute right-4 top-1/2 -translate-y-1/2 text-xl transition-transform duration-300 ${makeOpen ? "rotate-90" : ""}`}
            />
          </div>

          {/* Dropdown: Model */}
          <div className="relative flex-1">
            <select
              className="w-full appearance-none px-4 py-3 rounded-full bg-[#F1F1F1] text-sm sm:text-base outline-none"
              onFocus={() => setModelOpen(true)}
              onBlur={() => setModelOpen(false)}
            >
              <option>Choose a model</option>
            </select>
            <FiChevronDown
              className={`absolute right-4 top-1/2 -translate-y-1/2 text-xl transition-transform duration-300 ${modelOpen ? "rotate-90" : ""}`}
            />
          </div>

          {/* Dropdown: Year */}
          <div className="relative flex-1">
            <select
              className="w-full appearance-none px-4 py-3 rounded-full bg-[#F1F1F1] text-sm sm:text-base outline-none"
              onFocus={() => setYearOpen(true)}
              onBlur={() => setYearOpen(false)}
            >
              <option>Select Year</option>
            </select>
            <FiChevronDown
              className={`absolute right-4 top-1/2 -translate-y-1/2 text-xl transition-transform duration-300 ${yearOpen ? "rotate-90" : ""}`}
            />
          </div>

          <button className="bg-[#7800B0] text-white px-6 py-3 rounded-full text-sm sm:text-base whitespace-nowrap">
            Search
          </button>
        </div>
      </div>

      {/* Cars and Purple Bar */}
      <div className="relative h-[200px] sm:h-[250px] md:h-[300px]">
        <div className="absolute inset-x-0 bottom-0 h-[80px] sm:h-[100px] md:h-[120px] bg-[#7800B0] z-0" />

        <div className="absolute bottom-0 left-0 w-1/2 max-w-[300px] z-10">
          <img
            src="/Rectangle 17 (2).svg"
            alt="Green Truck"
            className="w-full h-auto object-contain"
          />
        </div>
        <div className="absolute bottom-0 right-0 w-1/2 max-w-[300px] z-10">
          <img
            src="/Rectangle 18.svg"
            alt="Orange Truck"
            className="w-full h-auto object-contain"
          />
        </div>
      </div>
    </div>
  );
}

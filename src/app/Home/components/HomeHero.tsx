"use client";

import Image from "next/image";
import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import Button from "../../../components/Button";

export default function HomeHero() {
  const [activeTab, setActiveTab] = useState<"Buy" | "Sell/Trades">("Buy");

  const handleTabClick = (tab: "Buy" | "Sell/Trades") => {
    setActiveTab(tab);
  };

  return (
    <section className="relative w-full lg:h-[450px] bg-[#EFE3F5] lg:bg-transparent max-md:mb-0 max-2xl:mb-64">
      {/* Background split (only for large screens) */}
      <div className="hidden lg:flex absolute top-0 left-0 w-full h-full z-0">
        <div className="w-3/4 bg-[#EFE3F5]" />
        <div className="w-1/4 bg-[#7800B0]" />
      </div>

      <div className="relative z-10 flex flex-col lg:flex-row h-full px-6 md:px-16 lg:px-32 pt-10 lg:pt-20 gap-10 lg:gap-0">
        {/* Left content */}
        <div className="flex flex-col items-start gap-5 max-w-[700px]">
          <div className="border-[#7800B0] border-l-4 pl-4 py-4">
            <h1 className="text-[#282828] text-3xl sm:text-5xl lg:text-[40px] xl:text-[50px] 2xl:text-[60px] font-bold leading-tight capitalize font-['Helvetica Now']">
              Car Selling Your Way
            </h1>
            <p className="text-[#626262] text-base sm:text-lg lg:text-[14px] font-normal leading-tight font-['Helvetica Now']">
              Our car valuation tool is powered by data from over 4 million
              listings, helping you find the best price when selling, trading or
              buying a car.
            </p>
          </div>
        </div>

        {/* Car image */}
        <div className="absolute top-[180px] sm:top-[200px] md:top-32 xl:top-5 right-0 w-full sm:w-[600px] md:w-[800px] lg:w-[1000px] h-[300px] lg:h-[700px] pointer-events-none">
          <div className="relative w-full h-full">
            <Image
              src="/Home/Car png 01 1.png"
              alt="Car Image"
              fill
              className="object-contain object-right"
              priority
            />
          </div>
        </div>

        {/* Form */}
        <div className="relative lg:absolute bottom-[-100px] z-20 w-full sm:w-[400px] mt-[200px] sm:mt-[140px] md:mt-[180px] lg:mt-[200px] ">
          <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col gap-4 ">
            {/* Tabs */}
            <div className="flex bg-[#F8F8F8] p-1 rounded-full">
              <button
                className={`w-1/2 py-2 text-sm font-medium rounded-full ${
                  activeTab === "Buy" ? "bg-[#7800B0] text-white" : "text-black"
                }`}
                onClick={() => handleTabClick("Buy")}
              >
                Buy
              </button>
              <button
                className={`w-1/2 py-2 text-sm font-medium rounded-full ${
                  activeTab === "Sell/Trades"
                    ? "bg-[#7800B0] text-white"
                    : "text-black"
                }`}
                onClick={() => handleTabClick("Sell/Trades")}
              >
                Sell/Trades
              </button>
            </div>

            {/* Conditional Fields */}
            {activeTab === "Buy" ? (
              <>
                <div className="relative w-full ">
                  {/* Select with custom dropdown icon */}
                  <select className="bg-[#F1F1F1] text-black py-3 px-4 pr-10 rounded-full w-full focus:outline-none appearance-none">
                    <option>License Plate</option>
                    <option>ABC-123</option>
                    <option>XYZ-789</option>
                  </select>

                  {/* Custom dropdown icon */}
                  <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-black">
                    <FaChevronDown size={13} />
                  </span>
                </div>

                <input
                  type="text"
                  placeholder="License Plate"
                  className="bg-[#F1F1F1] text-black py-3 px-4 rounded-full w-full focus:outline-none"
                />
              </>
            ) : (
              <>
                {/* First row: Used + All Makes */}
                <div className="flex flex-col sm:flex-row gap-3 w-full">
                  <div className="relative w-full">
                    <select className="bg-[#F1F1F1] text-black py-3 px-4 pr-10 rounded-full w-full focus:outline-none appearance-none">
                      <option>Used</option>
                      <option>New</option>
                      <option>Certified</option>
                    </select>
                    {/* Dropdown Icon */}
                    <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-black">
                      <FaChevronDown size={13} />
                    </span>
                  </div>

                  <div className="relative w-full">
                    <select className="bg-[#F1F1F1] text-black py-3 px-4 pr-10 rounded-full w-full focus:outline-none appearance-none">
                      <option>All Makes</option>
                      <option>Honda</option>
                      <option>Toyota</option>
                      <option>Ford</option>
                    </select>
                    {/* Dropdown Icon */}
                    <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-black">
                      <FaChevronDown size={13} />
                    </span>
                  </div>
                </div>

                {/* Second row: All Models + Zip Code */}
                <div className="flex flex-col sm:flex-row gap-3 w-full">
                  <div className="relative w-full">
                    <select className="bg-[#F1F1F1] text-black py-3 px-4 pr-10 rounded-full w-full focus:outline-none appearance-none">
                      <option>All Models</option>
                      <option>Civic</option>
                      <option>Corolla</option>
                      <option>Mustang</option>
                    </select>
                    {/* Dropdown Icon */}
                    <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-black">
                      <FaChevronDown size={13} />
                    </span>
                  </div>

                  <div className="relative w-full">
                    <input
                      type="text"
                      placeholder="Zip Code"
                      className="bg-[#F1F1F1] text-black py-3 px-4 rounded-full w-full focus:outline-none"
                    />
                  </div>
                </div>
              </>
            )}

            {/* Bottom Row: State + Button (Only in Buy Tab) */}

            <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md mx-auto">
              {activeTab === "Buy" && (
                <div className="relative w-full sm:w-1/2">
                  <select className="bg-[#F1F1F1] text-black py-3 px-4 pr-10 rounded-3xl w-full focus:outline-none appearance-none">
                    <option>State</option>
                    <option>Sindh</option>
                    <option>Punjab</option>
                  </select>

                  {/* Custom Icon */}
                  <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-black">
                    <FaChevronDown size={13} />
                  </span>
                </div>
              )}
              <Button
                className={`text-center py-3 px-4 rounded-3xl font-semibold max-md-flex${
                  activeTab === "Sell/Trades" ? "w-full" : "w-1/2"
                }`}
              >
                Get Your Offers
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

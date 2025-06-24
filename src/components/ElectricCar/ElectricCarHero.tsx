'use client';

import Image from "next/image";
// import { useState } from "react";

export default function ElectricCar() {
  // const [activeTab, setActiveTab] = useState<"Buy" | "Sell/Trades">("Buy");

  // const handleTabClick = (tab: "Buy" | "Sell/Trades") => {
  //   setActiveTab(tab);
  // };

  return (
    
    <section className="relative w-full lg:h-[550px] bg-[#EFE3F5] lg:bg-transparent">
        {/* Background split (only for large screens) */}
      <div className="hidden lg:flex absolute top-0 left-0 w-full h-full z-0">
        <div className="w-3/4 bg-[#EFE3F5]" />
        <div className="w-1/4 bg-[#7800B0]" />
      </div>

      <div className="relative z-10 flex flex-col lg:flex-row h-full px-6 md:px-16 lg:px-32 pt-10 lg:pt-20 gap-10 lg:gap-0">
        {/* Left content */}
        <div className="flex flex-col items-start gap-5 max-w-[700px]  pl-6">
          <h1 className="text-[#282828] text-4xl sm:text-5xl lg:text-[56px] font-bold leading-tight capitalize font-['Helvetica Now'] whitespace-normal lg:whitespace-nowrap">
  Find your electric car today
</h1>

          <p className="text-[#626262] text-base sm:text-lg lg:text-[20px] font-normal leading-tight font-['Helvetica Now']">
            Explore the latest EVs for sale, expert reviews and guides
          </p>
        </div>

        {/* Car image */}
        <div className="absolute top-[180px] sm:top-[200px] md:top-32 lg:top-20 right-0 w-full sm:w-[600px] md:w-[800px] lg:w-[1000px] h-[300px] lg:h-[700px] pointer-events-none">
          <div className="relative w-full h-full">
            <Image
              src="/electriccar/assets_da9ec6ac91ee446d8e80521b6cc2400c_0ab72633b0ac4f15ab0fe7b8b269afe2 1.svg"
              alt="Car Image"
              fill
              className="object-contain object-right"
              priority
            />
          </div>
        </div>

        {/* Form */}
<div className="relative lg:absolute bottom-[-40px] z-20 w-full sm:w-[400px] mt-[200px] sm:mt-[140px] md:mt-[180px] lg:mt-0">
  <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col gap-4">

    {/* Dropdown 1 */}
    <select className="bg-[#F1F1F1] text-black py-3 px-4 rounded-full w-full focus:outline-none">
      <option>Choose a make</option>
      <option>New</option>
      <option>Used</option>
      <option>Certified</option>
    </select>

    {/* Dropdown 2 */}
    <select className="bg-[#F1F1F1] text-black py-3 px-4 rounded-full w-full focus:outline-none">
      <option>Choose a modal</option>
      <option>Honda</option>
      <option>Toyota</option>
      <option>Ford</option>
    </select>

    {/* Dropdown 3 */}
    <select className="bg-[#F1F1F1] text-black py-3 px-4 rounded-full w-full focus:outline-none">
      <option>Choose a year</option>
      <option>2025</option>
      <option>2020</option>
      <option>2015</option>
    </select>

    {/* Submit Button */}
    <button className="bg-[#7800B0] text-white py-3 px-4 rounded-3xl w-full font-semibold">
      Get Your Offers
    </button>
  </div>
</div>

      </div>
    </section>
      
  );
}

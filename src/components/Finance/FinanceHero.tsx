'use client';

import Image from "next/image";
// import { useState } from "react";

export default function FinanceHero() {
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
        <div className="flex flex-col items-start gap-5 max-w-[700px]">
          {/* Title */}
          <div className="border-l-4 border-[#7800B0] pl-4">
            <h1 className="text-[#282828] text-4xl sm:text-5xl lg:text-[56px] font-bold leading-tight capitalize font-['Helvetica Now']">
              Shop With Real Rates
              <br className="hidden lg:inline" />

              <span> In Hand.</span>
            </h1>
          </div>

          {/* CTA Button and Text */}
          <div className="flex items-center gap-6 mt-4 flex-wrap">
            <button className="bg-[#7800B0] text-white px-6 py-3 rounded-full text-base shadow-md border-[1px] border-[#7800B0] hover:bg-white hover:text-[#7800B0] transition-colors duration-300">
              Get Pre-qualified
            </button>
            <p className="text-[#7800B0] text-base font-medium underline">
              Already pre-qualified? Retrieve your offer
              
            </p>
          </div>
        </div>

        {/* Car image */}
<div className="absolute top-[250px] sm:top-[200px] md:top-32 lg:top-20 right-0 w-full h-[200px] sm:h-[300px] md:h-[400px] lg:h-[500px] xl:h-[600px] 2xl:h-[700px] pointer-events-none">
  <div className="relative w-full h-full">
    <Image
      src="/pngimg.com - porsche_PNG10622 1.svg"
      alt="Car Image"
      fill
      className="object-contain object-right"
      priority
    />
  </div>
</div>

      </div>
    </section>
  );
}

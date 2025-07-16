import Image from "next/image";
import React from "react";
import { FiChevronDown } from "react-icons/fi";

const StartYourOnlineHero = () => {
  return (
    <div className="relative w-full bg-[#EFE3F5]  pt-16">
      {/* Heading Section */}
      <div className="text-center px-4">
        <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-10 font-geist-mono">
          Car Shopping The Express Way
        </h2>
        <p className="text-[#626262] text-base text-[16px]">
          Get full vehicle history and schedule a test drive before heading to
          the dealer.
        </p>
      </div>

      {/* Search Form Section */}
      <div className="relative z-20 mt-10 max-w-5xl mx-auto w-full px-4">
        <div className="flex flex-col md:flex-row items-center justify-center bg-white shadow-lg overflow-hidden gap-4 p-4 sm:p-2 text-black md:h-[100px] rounded-t-2xl">
          <div className="flex flex-col sm:flex-row gap-4">
  <div className="relative flex-1">
    <select className="w-full px-4 py-3 rounded-full bg-[#EBEBEB] text-sm sm:text-base outline-none appearance-none">
      <option>Choose a make</option>
    </select>
    <span className="pointer-events-none absolute right-4 top-1/2 transform -translate-y-1/2 text-black text-xl font-bold">
      <FiChevronDown />
    </span>
  </div>

  <div className="relative flex-1">
    <select className="w-full px-4 py-3 rounded-full bg-[#EBEBEB] text-sm sm:text-base outline-none appearance-none">
      <option>Choose a model</option>
    </select>
    <span className="pointer-events-none absolute right-4 top-1/2 transform -translate-y-1/2 text-black text-xl font-bold">
      <FiChevronDown />
    </span>
  </div>

  <div className="relative flex-1">
    <input
      type="text"
      placeholder="Zip Code"
      className="w-full px-4 py-3 rounded-full bg-[#EBEBEB] text-sm sm:text-base outline-none"
    />
  </div>
</div>

          <button className="bg-[#7800B0] text-white px-6 py-3 rounded-full text-sm sm:text-base whitespace-nowrap">
            Search
          </button>
        </div>
      </div>

      {/* Cars and Purple Bar */}
      <div className="relative  h-[200px] sm:h-[250px] md:h-[200px] lg:h-[120px]">
        {/* Purple Background Bar */}
        <div className="absolute inset-x-0 bottom-0 h-[80px] sm:h-[100px] md:h-[120px] bg-[#7800B0] z-0" />

        {/* Car Images */}
        <div className="absolute bottom-0 left-0 w-1/2 max-w-[300px] z-10">
          <Image
            src="/UsedCarsValue/Rectangle 17 (1).png"
            alt="Green Truck"
            width={500}
            height={300}
            className="w-full h-auto object-contain"
          />
        </div>
        <div className="absolute bottom-0 right-0 w-1/2 max-w-[300px] z-10">
          <Image
            src="/UsedCarsValue/Rectangle 18 (1).png"
            alt="Orange Truck"
            width={500}
            height={300}
            className="w-full h-auto object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default StartYourOnlineHero;

'use client';

import { useState } from 'react';

export default function CompareCars() {
  return (
    <section className="w-full bg-[#EFE3F5] py-12 px-4 sm:px-8 lg:px-24 border-b-[60px] border-[#7800B0] lg:mb-40">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start gap-12">
        {/* Left Content */}
        <div className="flex-1  lg:mt-[40px]">
          <h1 className="text-4xl sm:text-5xl font-bold text-[#282828] mb-4">
            Compare Cars
          </h1>
          <p className="text-[#626262] text-base sm:text-lg max-w-md">
            Choose the cars you’d like to compare side-by-side or browse
            some of our most popular car comparisons below
          </p>
        </div>

        {/* Right Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md w-full max-w-3xl flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {/* Car 01 */}
            <div>
              <h2 className="text-[#7800B0] font-semibold text-lg mb-2">Car 01</h2>
              <div className="space-y-4">
                <select className="w-full bg-[#F1F1F1] text-black py-3 px-4 rounded-full">
                  <option>Choose a make</option>
                </select>
                <select className="w-full bg-[#F1F1F1] text-black py-3 px-4 rounded-full">
                  <option>Choose a modal</option>
                </select>
                <select className="w-full bg-[#F1F1F1] text-black py-3 px-4 rounded-full">
                  <option>Choose a year</option>
                </select>
              </div>
            </div>

            {/* Car 02 */}
            <div>
              <h2 className="text-[#7800B0] font-semibold text-lg mb-2">Car 02</h2>
              <div className="space-y-4">
                <select className="w-full bg-[#F1F1F1] text-black py-3 px-4 rounded-full">
                  <option>Choose a make</option>
                </select>
                <select className="w-full bg-[#F1F1F1] text-black py-3 px-4 rounded-full">
                  <option>Choose a modal</option>
                </select>
                <select className="w-full bg-[#F1F1F1] text-black py-3 px-4 rounded-full">
                  <option>Choose a year</option>
                </select>
              </div>
            </div>
          </div>

          {/* Button */}
          <div className="mt-8">
            <button className="w-full bg-[#7800B0] text-white text-base sm:text-lg py-3 rounded-full font-semibold">
              Start Comparison
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

'use client';

import React, { useState } from 'react';
import Image from 'next/image';

// Moved SVGs into functional components to avoid hydration errors
const ChevronDownIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);

const LocationMarkerIcon = () => (
  <svg className="h-5 w-5 text-purple-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 11.75a2 2 0 100-4 2 2 0 000 4z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21c-4-4.667-6-8-6-11a6 6 0 1112 0c0 3-2 6.333-6 11z" />
  </svg>
);

const CertifiedPreOwnedSection = () => {
  const [zipCode, setZipCode] = useState('');

  const logos = [
    { name: 'Ford', imageUrl: '/UsedCars/image 16.png' },
    { name: 'Chevrolet', imageUrl: '/UsedCars/image 17.png' },
    { name: 'Jeep', imageUrl: '/UsedCars/image 18.png' },
    { name: 'Dodge', imageUrl: '/UsedCars/image 19.png' },
    { name: 'Toyota', imageUrl: '/UsedCars/image 20.png' },
    { name: 'Honda', imageUrl: '/UsedCars/image 21.png' },
    { name: 'BMW', imageUrl: '/UsedCars/image 22.png' },
    { name: 'GMC', imageUrl: '/UsedCars/image 23.png' },
  ];

  return (
    <div className="max-md:pt-12 md:py-12 mt-10 md:mt-30 max-w-[1300px] flex justify-center items-center mx-auto">
      <div className="container mx-auto text-center">
        <h2 className="font-geist-mono font-bold text-[26px] md:text-[42px] text-gray-900 mb-10">
          Find Great Deals On Certified Pre-Owned Cars
          <div className="w-1/7 border-b-4 border-[#7800B0] mx-auto"></div>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 px-4 sm:px-6 lg:px-8">
          {/* Left Section: Search Filters */}
          <div className="bg-[#EFE3F5] rounded-2xl p-6">
            <h3 className="text-md font-geist-mono font-semibold text-gray-900 mb-4 text-center">
              Search Certified Pre-Owned by Make & Model
            </h3>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="relative">
                <select
                  id="make"
                  className="block appearance-none w-full bg-gray-100 border border-gray-300 text-gray-700 py-3 px-4 pr-8 rounded-full leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                >
                  <option>All Makes</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                  <ChevronDownIcon />
                </div>
              </div>

              <div className="relative">
                <select
                  id="model"
                  className="block appearance-none w-full bg-gray-100 border border-gray-300 text-gray-700 py-3 px-4 pr-8 rounded-full leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                >
                  <option>All Models</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                  <ChevronDownIcon />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="relative">
                <input
                  type="text"
                  name="zip"
                  id="zip"
                  placeholder="Zip"
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value)}
                  className="block w-full bg-gray-100 border border-gray-300 text-gray-700 py-3 px-4 rounded-full leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <LocationMarkerIcon />
                </div>
              </div>

              <div className="relative">
                <select
                  id="radius"
                  className="block appearance-none w-full bg-gray-100 border border-gray-300 text-gray-700 py-3 px-4 pr-8 rounded-full leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                >
                  <option>Radius</option>
                  <option>25 mi</option>
                  <option>50 mi</option>
                  <option>75 mi</option>
                  <option>100 mi</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                  <ChevronDownIcon />
                </div>
              </div>
            </div>

            <button
              type="button"
              className="bg-[#7800B0] text-white border-2 border-[#EFE3F5] font-bold py-3 px-6 rounded-full md:w-1/2 transition duration-200 ease-in-out hover:bg-white hover:text-[#7800B0] hover:border-[#7800B0] focus:outline-none focus:ring-2 focus:ring-[#7800B0] focus:ring-offset-2"
            >
              Search Certified Pre-Owned
            </button>
          </div>

          {/* Right Section: Logos */}
          <div className="bg-white p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 text-left">
              Browse Certified Pre-Owned Vehicles
            </h3>

            <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
              {logos.map((logo) => (
                <div key={logo.name} className="flex items-center justify-center h-16">
                  <Image
                    src={logo.imageUrl}
                    alt={logo.name}
                    height={60}
                    width={120}
                    objectFit="contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertifiedPreOwnedSection;

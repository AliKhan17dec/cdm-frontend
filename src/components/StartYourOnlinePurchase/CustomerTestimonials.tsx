import React from 'react';
import Image from 'next/image';
import { FaStar } from 'react-icons/fa'; // You can install react-icons if not already

const CustomerTestimonials = () => {
  return (
    <div className="relative py-16 mt-20 overflow-hidden">
      {/* Left BG Image */}
      <div className="absolute bottom-0 left-0 z-0">
        <Image
          src="/“ (1).svg" // Replace with your actual image path
          alt="Left decoration"
          width={200}
          height={200}
        />
      </div>

      {/* Right BG Image */}
      <div className="absolute bottom-0 right-0 z-0">
        <Image
          src="/“ (2).svg" // Replace with your actual image path
          alt="Right decoration"
          width={200}
          height={200}
        />
      </div>

      {/* Content */}
      <div className="container mx-auto text-center relative z-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Customer Testimonials</h2>
        <div className="w-1/12 border-t-4 border-[#7800B0] mx-auto mb-12" />

        {/* Testimonial Card */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-white shadow-lg p-6 rounded-lg min-h-[220px] relative text-left">
            {/* Top Section */}
            <div className="flex justify-between items-start mb-4">
              {/* Customer Image */}
              <div className="flex-shrink-0">
                <Image
                  src="/Ellipse 3.svg" // Replace with actual customer image
                  alt="Customer"
                  width={50}
                  height={50}
                  className="rounded-full"
                />
              </div>

              {/* Stars */}
              <div className="flex space-x-1">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className="text-[#7800B0]" />
                ))}
              </div>
            </div>

            {/* Review Content */}
            <p className="text-gray-700 italic mb-4">&quot;This is a testimonial from a happy customer! Excellent experience, would highly recommend.&quot;</p>
            <p className="font-semibold text-gray-900">– John Doe</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerTestimonials;

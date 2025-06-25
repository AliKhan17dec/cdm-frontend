"use client";
import Link from "next/link";
import Image from "next/image";
import { HeartIcon } from "@heroicons/react/24/outline";
import { carListings } from "../../../app/Data/CarData"; // import directly here!

const dealIconMap: Record<string, string> = {
  "Great Deal": "/icons/Great Deal.svg",
  "Good Deal": "/icons/Good Deal.svg",
  "Fair Deal": "/icons/Fair Deal.svg",
  "High Priced": "/icons/High Priced.svg",
  Overpriced: "/icons/Overpriced.svg",
  Uncertain: "/icons/Uncertain.svg",
  "No Rating": "/icons/No Rating.svg",
};

export default function CarCardGrid() {
  return (
    <div className="w-full flex justify-center">
      <div className="grid 
    grid-cols-1 
    lg:grid-cols-2 
    xl:grid-cols-3 
    gap-6
    place-items-center
    w-full">
        {carListings.map((car) => (
          <Link
            href={`/AllCars/${car.id}`}
            key={car.id}
            className="block group"
            prefetch={false}
          >
            <div className="w-[280px] h-[500px] 2xl:w-[300px] 2xl:h-[510px] bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden group-hover:shadow-lg transition-shadow flex flex-col">
              {/* Car Image */}
              <div className="relative mt-4 px-2">
                <img
                  src={car.images[0] || "/placeholder.svg"}
                  alt={`${car.year} ${car.make} ${car.model}`}
                  className="w-full h-[150px] object-cover rounded-lg"
                />
                <button className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-sm hover:bg-gray-50">
                  <HeartIcon className="h-5 w-5 text-gray-400" />
                </button>
              </div>
              {/* Car Details */}
              <div className="p-4 flex flex-col flex-grow">
                <p className="text-xs text-black mb-2">{car.sponsored}</p>
                <h3 className="font-bold text-gray-900 mb-2 text-base">
                  {car.year} {car.make} {car.model}
                </h3>
                <div className="mb-3">
                  <div className="flex flex-col gap-0.5">
                    <div className="flex justify-between items-baseline">
                      <span className="text-[18px] text-black font-medium leading-tight">
                        {car.mileage}
                      </span>
                      <span className="text-[24px] font-bold text-[#7800B0] leading-tight">
                        {car.price}
                      </span>
                    </div>
                    <div className="flex justify-between items-baseline mt-1">
                      <span className="text-[15px] text-black font-normal">
                        {car.engine}
                      </span>
                      <span className="text-[15px] text-black font-normal leading-tight">
                        Est. {car.originalPrice}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex justify-end mb-3">
                  <div className="flex items-center gap-1">
                    <div className="rounded-full">
                      <Image
                        src={dealIconMap[car.deal ?? ""] || "/icons/default-deal.svg"}
                        alt={car.deal || "Deal icon"}
                        width={18}
                        height={18}
                      />
                    </div>
                    <span className="text-sm font-semibold text-black">
                      {car.deal}
                    </span>
                  </div>
                </div>
                <p className="text-[15px] text-gray-600 mb-4">
                  {car.features}
                </p>
                <div className="flex gap-6 mb-3 flex-col xs:flex-row">
                  <button className="flex-1 bg-[#7800B0] text-white py-2 px-4 rounded-full text-sm font-medium hover:bg-white hover:text-[#7800B0] border-2 border-[#7800B0] transition-colors">
                    Request info
                  </button>
                </div>
              </div>
              <div className="bg-[#EFE3F5] px-5 py-2 flex items-center justify-between rounded-b-2xl">
                <span className="text-[15px] text-black">{car.location}</span>
                <button className="flex gap-1 items-center">
                  <span className="w-2 h-2 bg-[#7800B0] rounded-full inline-block"></span>
                  <span className="w-2 h-2 bg-[#7800B0] rounded-full inline-block"></span>
                  <span className="w-2 h-2 bg-[#7800B0] rounded-full inline-block"></span>
                </button>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

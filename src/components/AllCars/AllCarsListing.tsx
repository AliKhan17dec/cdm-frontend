"use client";

import { useState } from "react";
import { ChevronDownIcon, HeartIcon } from "@heroicons/react/24/outline";
import { MapPinIcon } from "@heroicons/react/24/solid";
import Image from "next/image";

import LocationAndDelivery from "./ExtendableSideBar/LocationAndDelivery";
import PriceAndPayment from "./ExtendableSideBar/PriceAndPayment";
import Mileage from "./ExtendableSideBar/Mileage";
import Years from "./ExtendableSideBar/Years";
import OnlineShoppingOptions from "./ExtendableSideBar/OnlineShoppingOptions";
import ExteriorColorFilter from "./ExtendableSideBar/ExteriorColorFilter";
import InteriorColorFilter from "./ExtendableSideBar/InteriorColorFilter";
import Transmission from "./ExtendableSideBar/Transmission";
import Make from "./ExtendableSideBar/Make";
import FuelType from "./ExtendableSideBar/FuelType";
import Engine from "./ExtendableSideBar/Engine";
import HybridAndElectric from "./ExtendableSideBar/HybridAndElectric";
import NewUsedCpo from "./ExtendableSideBar/NewUsedCpo";
import Features from "./ExtendableSideBar/Features";
import NumberOfSeatsOption from "./ExtendableSideBar/NumberOfSeats";
import NumberOfDoorOption from "./ExtendableSideBar/NumberOfDoors";
import DealRatings from "./ExtendableSideBar/DealRating";
import PhotosOption from "./ExtendableSideBar/Photos";
import VehicleHistoryOption from "./ExtendableSideBar/VehicleHistory";
import VehiclesHistory2 from "./ExtendableSideBar/VehicleHistory2";
import DaysOnMarket from "./ExtendableSideBar/DaysOnMarket";
import GasMileage from "./ExtendableSideBar/GasMileage";
import NHTSAOverallSafetyRating from "./ExtendableSideBar/NHTSAOverallSafetyRating";
import PriceDropsption from "./ExtendableSideBar/PriceDrops";
import DealerRating from "./ExtendableSideBar/Dealerrating";
import SellerTypeOption from "./ExtendableSideBar/SellerType";
import { carListings } from "../../app/Data/CarData";
import Link from "next/link";

export default function CarMarketplace() {
  const [activeTab, setActiveTab] = useState<"license" | "make">("license");
  const [selectedMake, setSelectedMake] = useState<string>("All Makes");
  const [selectedModel, setSelectedModel] = useState<string>("All Models");
  const [selectedZipCode, setSelectedZipCode] = useState<string>("Zip Code");
  const [active, setActive] = useState<"car" | "body" | "price">("car");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const cardsPerPage = 12;

  // --- Pagination logic ---
  const indexOfLastCard = currentPage * cardsPerPage;
  const indexOfFirstCard = indexOfLastCard - cardsPerPage;
  const currentCards = carListings.slice(indexOfFirstCard, indexOfLastCard);
  const totalPages = Math.ceil(carListings.length / cardsPerPage);

  // --- Render page numbers for pagination ---
  const renderPageNumbers = (): (number | string)[] => {
    const pages: (number | string)[] = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, "...", totalPages);
      } else if (currentPage > totalPages - 3) {
        pages.push(1, "...", totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, "...", currentPage, "...", totalPages);
      }
    }
    return pages;
  };

  // --- Scroll to top handler ---
  const handlePageClick = (num: number) => {
    setCurrentPage(num);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const dealIconMap: Record<string, string> = {
    "Great Deal": "/icons/Great Deal.svg",
    "Good Deal": "/icons/Good Deal.svg",
    "Fair Deal": "/icons/Fair Deal.svg",
    "High Priced": "/icons/High Priced.svg",
    Overpriced: "/icons/Overpriced.svg",
    Uncertain: "/icons/Uncertain.svg",
    "No Rating": "/icons/No Rating.svg",
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen px-2 md:px-8 bg-gray-50">
      {/* Sidebar */}
      <div className="w-full md:w-80 bg-white p-3 md:p-6 shadow-sm md:rounded-xl mb-4 md:mb-0 border-b md:border-none">
        {/* Tab Navigation */}
        <div className="flex mb-6 bg-[#FCFCFC]">
          <button
            onClick={() => setActiveTab("license")}
            className={`px-4 py-2 rounded-3xl text-sm font-medium ${
              activeTab === "license"
                ? "bg-gray-800 text-white"
                : "bg-[#F8F8F8] text-gray-700"
            }`}
          >
            License plate/VIN
          </button>
          <button
            onClick={() => setActiveTab("make")}
            className={`px-4 py-2 rounded-3xl text-sm font-medium ${
              activeTab === "make"
                ? "bg-gray-800 text-white"
                : "bg-[#F8F8F8] text-gray-700"
            }`}
          >
            Make/Model
          </button>
        </div>
        {/* Filter Buttons */}
        <div className="flex mb-6 rounded-lg">
          <button
            className={`px-4 py-2 text-sm font-medium border-r-[1px] border-[#626262] rounded-l-lg
            ${
              active === "car"
                ? "bg-[#7800B0] text-white"
                : "bg-gray-200 text-gray-700"
            }`}
            onClick={() => setActive("car")}
          >
            Car
          </button>
          <button
            className={`px-4 py-2 text-sm font-medium
            ${
              active === "body"
                ? "bg-[#7800B0] text-white"
                : "bg-gray-200 text-gray-700"
            }`}
            onClick={() => setActive("body")}
          >
            Body style
          </button>
          <button
            className={`px-4 py-2 text-sm font-medium border-l-[1px] border-[#626262] rounded-r-lg
            ${
              active === "price"
                ? "bg-[#7800B0] text-white"
                : "bg-gray-200 text-gray-700"
            }`}
            onClick={() => setActive("price")}
          >
            Price
          </button>
        </div>
        {/* Make Dropdown */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-black mb-2">
            Make
          </label>
          <div className="relative">
            <select
              value={selectedMake}
              onChange={(e) => setSelectedMake(e.target.value)}
              className="w-full p-3 rounded-3xl appearance-none bg-[#EBEBEB] text-black focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option>All Makes</option>
              <option>Mazda</option>
              <option>Nissan</option>
              <option>Toyota</option>
            </select>
            <ChevronDownIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          </div>
        </div>
        {/* Model Dropdown */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-black mb-2">
            Model
          </label>
          <div className="relative">
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="w-full p-3 rounded-3xl appearance-none bg-[#EBEBEB] text-black focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option>All Models</option>
              <option>CX-5</option>
              <option>Pathfinder</option>
              <option>Rogue</option>
            </select>
            <ChevronDownIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          </div>
        </div>
        {/* Zip Code Dropdown */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-black mb-2">
            Zip Code
          </label>
          <div className="relative">
            <select
              value={selectedZipCode}
              onChange={(e) => setSelectedZipCode(e.target.value)}
              className="w-full p-3 rounded-3xl appearance-none bg-[#EBEBEB] text-black focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option>Zip Code</option>
              <option>07094</option>
              <option>07030</option>
              <option>07302</option>
            </select>
            <ChevronDownIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          </div>
        </div>
        {/* Search Button */}
        <button className="w-full bg-[#7800B0] text-white py-3 rounded-3xl font-medium hover:bg-white hover:text-[#7800B0] border-[2px] border-[#7800B0] transition-colors mb-6">
          Search
        </button>
        {/* Expandable Sections */}
        <div className="space-y-4">
          <LocationAndDelivery />
          <PriceAndPayment />
          <Mileage />
          <Years />
          <OnlineShoppingOptions />
          <ExteriorColorFilter />
          <InteriorColorFilter />
          <Transmission />
          <Make />
          <FuelType />
          <Engine />
          <HybridAndElectric />
          <NewUsedCpo />
          <Features />
          <NumberOfSeatsOption />
          <NumberOfDoorOption />
          <DealRatings />
          <PhotosOption />
          <VehicleHistoryOption />
          <VehiclesHistory2 />
          <DaysOnMarket />
          <GasMileage />
          <NHTSAOverallSafetyRating />
          <PriceDropsption />
          <DealerRating />
          <SellerTypeOption />
        </div>
      </div>
      {/* Main Content */}
      <div className="flex-1 p-2 md:p-6 w-full">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 md:mb-6 gap-2">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-gray-900 mb-1 md:mb-2">
              Used SUV / Crossovers For Sale Near Secaucus, NJ
            </h1>
            <div className="flex flex-wrap items-center gap-2 text-gray-600 text-sm md:text-base">
              <span>{carListings.length} results</span>
              <div className="flex items-center gap-1">
                <MapPinIcon className="h-4 w-4 text-[#7800B0]" />
                <span className="text-[#7800B0] font-medium">Secaucus, NJ</span>
              </div>
            </div>
          </div>
        </div>

        {/* Car Listings Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-4 md:gap-6">
          {currentCards.map((car) => (
            <Link
              href={`/AllCars/${car.id}`}
              key={car.id}
              className="block group"
              prefetch={false}
            >
              <div className="bg-white rounded-2xl shadow-sm border border-gray-00 overflow-hidden group-hover:shadow-lg transition-shadow">
                {/* Car Image */}
                <div className="relative mt-4">
                  <img
                    src={car.images[0] || "/placeholder.svg"}
                    alt={`${car.year} ${car.make} ${car.model}`}
                    className="w-full h-48 px-2 object-cover"
                  />
                  <button className="absolute top-7 right-3 p-2 bg-white rounded-full shadow-sm hover:bg-gray-50">
                    <HeartIcon className="h-5 w-5 text-gray-400" />
                  </button>
                </div>

                {/* Car Details */}
                <div className="p-4">
                  <p className="text-xs text-black mb-2">{car.sponsored}</p>
                  <h3 className="font-bold text-gray-900 mb-2">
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
                          src={
                            dealIconMap[car.deal] || "/icons/default-deal.svg"
                          }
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
                  <div className="flex gap-6 md:gap-10 mb-3 flex-col xs:flex-row">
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

        {/* Pagination */}
        <div className="flex justify-center mt-6 md:mt-8">
          <div className="flex gap-2 md:gap-3 flex-wrap">
            {renderPageNumbers().map((num, idx) =>
              num === "..." ? (
                <span
                  key={`ellipsis-${idx}`}
                  className="text-[#7800B0] px-2 py-1 font-medium"
                >
                  ....
                </span>
              ) : (
                <button
                  key={`page-${num}`}
                  onClick={() => handlePageClick(Number(num))}
                  className={`px-3 md:px-4 py-2 md:py-3 rounded-lg border-2 ${
                    currentPage === num
                      ? "bg-[#7800B0] text-white border-[#7800B0]"
                      : "bg-white text-[#7800B0] border-[#7800B0]"
                  } font-semibold transition`}
                >
                  {typeof num === "number" && num < 10 ? `0${num}` : num}
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

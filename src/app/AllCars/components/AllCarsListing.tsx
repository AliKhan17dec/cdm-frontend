"use client";

import { useState } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { MapPinIcon } from "@heroicons/react/24/solid";
import CarCardGrid from "@/app/AllCars/components/CarCards/CarCards"; // <-- import your card grid component here!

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
import { carListings } from "../../Data/CarData"; // Only used for result count


export default function CarMarketplace() {
  const [activeTab, setActiveTab] = useState<"license" | "make">("license");
  const [selectedMake, setSelectedMake] = useState<string>("All Makes");
  const [selectedModel, setSelectedModel] = useState<string>("All Models");
  const [selectedZipCode, setSelectedZipCode] = useState<string>("Zip Code");
  const [active, setActive] = useState<"car" | "body" | "price">("car");
  const [mileageMax, setMileageMax] = useState<number | null>(null);
  const [yearRange, setYearRange] = useState<{ min: number | null; max: number | null }>({
  min: null,
  max: null,
  });
  // with your other useState calls at the top
  const [transmissions, setTransmissions] = useState<string[]>([]);
  const [makes, setMakes] = useState<string[]>([]);
  const [doors, setDoors] = useState<number[]>([]);
  const [dealRatings, setDealRatings] = useState<string[]>([]);
  const [hideNoPhotos, setHideNoPhotos] = useState(false);
  const [daysOnMarket, setDaysOnMarket] = useState<[number, number]>([1, 1000]);
  const [gasMpg, setGasMpg] = useState<[number, number]>([9, 131]);
  const [nhtsaRatings, setNhtsaRatings] = useState<string[]>([]);
  const [exteriorColors, setExteriorColors] = useState<string[]>([]);
  const [interiorColors, setInteriorColors] = useState<string[]>([]);






  return (
    <div className=" flex flex-col md:flex-row min-h-screen px-6 md:px-20 lg:px-14 xl:px-10 2xl:px-28 bg-white mt-6 lg:mt-14">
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
        <div className="flex mb-6 rounded-2xl">
          <button
            className={`px-4 py-2 text-sm font-medium border-r-[1px] border-gray-200 rounded-l-lg
            ${
              active === "car"
                ? "bg-[#7800B0] text-white"
                : "bg-transparent text-[#626262]"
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
                : "bg-transparent text-[#626262]"
            }`}
            onClick={() => setActive("body")}
          >
            Body style
          </button>
          <button
            className={`px-4 py-2 text-sm font-medium border-l-[1px] border-gray-200 rounded-r-lg
            ${
              active === "price"
                ? "bg-[#7800B0] text-white"
                : "bg-transparent text-[#626262]"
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
          <Mileage value={mileageMax} onChange={setMileageMax}/>
          <Years 
          minYear={yearRange.min}
          maxYear={yearRange.max}
          onChange={setYearRange}
          />
          <OnlineShoppingOptions />
          <ExteriorColorFilter value={exteriorColors} onChange={setExteriorColors}/>
          <InteriorColorFilter value={interiorColors} onChange={setInteriorColors}/>
          <Transmission value={transmissions} onChange={setTransmissions}/>
          <Make value={makes} onChange={setMakes}/>
          <FuelType />
          <Engine />
          <HybridAndElectric />
          <NewUsedCpo />
          <Features />
          <NumberOfSeatsOption />
          <NumberOfDoorOption value={doors} onChange={setDoors}/>
          <DealRatings value={dealRatings} onChange={setDealRatings}/>
          <PhotosOption value={hideNoPhotos} onChange={setHideNoPhotos}/>
          <VehicleHistoryOption />
          <VehiclesHistory2 />
          <DaysOnMarket value={daysOnMarket} onChange={setDaysOnMarket}/>
          <GasMileage value={gasMpg} onChange={setGasMpg}/>
          <NHTSAOverallSafetyRating onChange={setNhtsaRatings}/>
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
        <CarCardGrid mileageMax={mileageMax} yearRange={yearRange} transmissions={transmissions} makes={makes} doors={doors} deals={dealRatings} photosOnly={hideNoPhotos} daysOnMarket={daysOnMarket} gasMpg={gasMpg} nhtsaRatings={nhtsaRatings} exteriorColors={exteriorColors} interiorColors={interiorColors}/>

      </div>
    </div>
  );
}

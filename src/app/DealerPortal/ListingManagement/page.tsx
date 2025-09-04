"use client";

import { useState, useEffect } from "react";
import { Search, ChevronDown } from "lucide-react";
import Image from "next/image";
import { uploadToCloudinary } from "@/lib/cloudinary";
import {
  submitListing,
  fetchMyListings,
  deleteListing,
  updateListing,
} from "@/lib/api";
import DealerListingTable from "../Components/DealerListingTable";
import { FaCloud } from "react-icons/fa";

export default function ListingManagement() {
  const [showForm, setShowForm] = useState(false);
  const [mainImageFile, setMainImageFile] = useState<File | null>(null);
  const [mainImagePreview, setMainImagePreview] = useState<string | null>(null);
  const [subImageFiles, setSubImageFiles] = useState<File[]>([]);
  const [subImagePreviews, setSubImagePreviews] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const MAX_IMAGE_SIZE = 2 * 1024 * 1024;

  // Flat fields
  const [formData, setFormData] = useState({
    title: "",
    year: "",
    make: "",
    model: "",
    price: "",
    averageprice: "",
    originalPrice: "",
    mileage: "",
    engine: "",
    horsepower: "",
    drivetrain: "",
    transmission: "",
    fuelType: "",
    mpg: "",
    exteriorColor: "",
    interiorColor: "",
    condition: "Used",
    location: "",
    deal: "",
    dealAmountBelowMarket: "",
    sponsored: "",
    features: "",
  });

  // Nested object fields
  const [overview, setOverview] = useState({
    trim: "",
    condition: "Used",
    vin: "",
    stockNumber: "",
    bodyType: "",
  });
  const [fuelEconomy, setFuelEconomy] = useState({
    tankSize: "",
    city: "",
    highway: "",
    combined: "",
  });
  const [measurements, setMeasurements] = useState({
    doors: "",
    frontLegroom: "",
    backLegroom: "",
    cargoVolume: "",
  });
  const [history, setHistory] = useState({
    accidentCount: "",
    ownerCount: "",
    hasCleanTitle: "true",
  });
  const [safetyRatings, setSafetyRatings] = useState({
    overall: "",
    side: "",
    frontal: "",
    rollover: "",
  });

  // Array fields
  const [safety, setSafety] = useState<string[]>([]);
  const [options, setOptions] = useState<string[]>([]);
  const [optionsInput, setOptionsInput] = useState("");

  // Dealer’s listings
  const [listings, setListings] = useState<any[]>([]);
  const [loadingListings, setLoadingListings] = useState(true);

  // ---- helpers ----
  const loadListings = async () => {
    setLoadingListings(true);
    try {
      const res = await fetchMyListings(); // cookie-based
      setListings(res);
    } catch (e: any) {
      if (
        typeof window !== "undefined" &&
        e.message?.toLowerCase().includes("unauthorized")
      ) {
        window.location.href = "/Auth/login";
        return;
      }
      alert("Failed to fetch listings: " + (e.message || "Unknown error"));
    } finally {
      setLoadingListings(false);
    }
  };

  // Fetch listings on mount and whenever a submit/delete/update completes
  useEffect(() => {
    loadListings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSubmitting]);

  // ---- HANDLERS ----
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleOverviewChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setOverview((prev) => ({ ...prev, [name]: value }));
  };
  const handleFuelEconomyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFuelEconomy((prev) => ({ ...prev, [name]: value }));
  };
  const handleMeasurementsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setMeasurements((prev) => ({ ...prev, [name]: value }));
  };
  const handleHistoryChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setHistory((prev) => ({ ...prev, [name]: value }));
  };

  const handleSafetyRatingsChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    setSafetyRatings((prev) => ({ ...prev, [name]: value }));
  };
  const handleSafetyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    setSafety((prev) =>
      checked ? [...prev, value] : prev.filter((item) => item !== value)
    );
  };

  // IMAGE HANDLERS
  const handleMainImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > MAX_IMAGE_SIZE) {
        alert("File too large! Maximum size is 2MB.");
        return;
      }
      setMainImageFile(file);
      setMainImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > MAX_IMAGE_SIZE) {
        alert("File too large! Maximum size is 2MB.");
        return;
      }
      setSubImageFiles((prev) => [...prev, file]);
      setSubImagePreviews((prev) => [...prev, URL.createObjectURL(file)]);
    }
  };

  const removeSubImage = (idx: number) => {
    setSubImageFiles((prev) => prev.filter((_, i) => i !== idx));
    setSubImagePreviews((prev) => prev.filter((_, i) => i !== idx));
  };
  const removeMainImage = () => {
    if (subImageFiles.length > 0) {
      const [nextMainFile, ...restSubFiles] = subImageFiles;
      const [nextMainPreview, ...restSubPreviews] = subImagePreviews;
      setMainImageFile(nextMainFile);
      setMainImagePreview(nextMainPreview);
      setSubImageFiles(restSubFiles);
      setSubImagePreviews(restSubPreviews);
    } else {
      setMainImageFile(null);
      setMainImagePreview(null);
    }
  };

  // SUBMIT
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      // Upload images
      let mainImageUrl = "";
      if (mainImageFile) mainImageUrl = await uploadToCloudinary(mainImageFile);

      const subImageUrls: string[] = [];
      for (const file of subImageFiles) {
        const url = await uploadToCloudinary(file);
        subImageUrls.push(url);
      }

      const parsedOptions = optionsInput
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      // Build payload
      const payload = {
        ...formData,
        year: formData.year ? Number(formData.year) : null,
        price: formData.price ? Number(formData.price) : null,
        averageprice: formData.averageprice
          ? Number(formData.averageprice)
          : null,
        mainImage: mainImageUrl,
        subImages: subImageUrls,
        images: [mainImageUrl, ...subImageUrls].filter(Boolean),
        overview: { ...overview },
        fuelEconomy: { ...fuelEconomy },
        measurements: { ...measurements },
        safety,
        options: parsedOptions,
        history: {
          accidentCount: history.accidentCount
            ? Number(history.accidentCount)
            : 0,
          ownerCount: history.ownerCount ? Number(history.ownerCount) : 0,
          hasCleanTitle: history.hasCleanTitle === "true",
        },
        safetyRatings: {
          overall: safetyRatings.overall ? Number(safetyRatings.overall) : 0,
          side: safetyRatings.side ? Number(safetyRatings.side) : 0,
          frontal: safetyRatings.frontal ? Number(safetyRatings.frontal) : 0,
          rollover: safetyRatings.rollover ? Number(safetyRatings.rollover) : 0,
        },
        isFavorited: false,
        dealerRating: 5,
        dealerReviewCount: 0,
      };

      await submitListing(payload); // cookie-based
      alert("Listing submitted!");
      await loadListings(); // refresh table

      // Reset form
      setFormData({
        title: "",
        year: "",
        make: "",
        model: "",
        price: "",
        averageprice: "",
        originalPrice: "",
        mileage: "",
        engine: "",
        horsepower: "",
        drivetrain: "",
        transmission: "",
        fuelType: "",
        mpg: "",
        exteriorColor: "",
        interiorColor: "",
        condition: "Used",
        location: "",
        deal: "",
        dealAmountBelowMarket: "",
        sponsored: "",
        features: "",
      });
      setOverview({
        trim: "",
        condition: "Used",
        vin: "",
        stockNumber: "",
        bodyType: "",
      });
      setFuelEconomy({ tankSize: "", city: "", highway: "", combined: "" });
      setMeasurements({
        doors: "",
        frontLegroom: "",
        backLegroom: "",
        cargoVolume: "",
      });
      setHistory({ accidentCount: "", ownerCount: "", hasCleanTitle: "true" });
      setSafetyRatings({ overall: "", side: "", frontal: "", rollover: "" });
      setSafety([]);
      setOptions([]);
      setOptionsInput("");
      setMainImageFile(null);
      setMainImagePreview(null);
      setSubImageFiles([]);
      setSubImagePreviews([]);
      setShowForm(false);
    } catch (err: any) {
      if (err?.message?.toLowerCase().includes("unauthorized")) {
        alert("Your session expired. Please log in again.");
        if (typeof window !== "undefined") window.location.href = "/Auth/login";
      } else {
        alert("Error: " + err.message);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteListing = async (listingId: string | number) => {
    try {
      await deleteListing(String(listingId)); // <-- normalize to string
      await loadListings();
      alert("Listing deleted!");
    } catch (err: any) {
      if (err?.message?.toLowerCase().includes("unauthorized")) {
        if (typeof window !== "undefined") window.location.href = "/Auth/login";
      } else {
        alert("Failed to delete listing: " + err.message);
      }
    }
  };

  const handleUpdateListing = async (data: any) => {
    try {
      await updateListing(data.id, data); // cookie-based
      await loadListings();
      alert("Listing updated!");
    } catch (err: any) {
      if (err?.message?.toLowerCase().includes("unauthorized")) {
        if (typeof window !== "undefined") window.location.href = "/Auth/login";
      } else {
        alert("Failed to update listing: " + err.message);
      }
    }
  };

  const currentYear = new Date().getFullYear();
  const yearOptions = Array.from({ length: 40 }, (_, i) => currentYear - i);

  return (
    <div className="flex-1 p-6 space-y-6">
      <div className="flex justify-start">
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-[#7800B0] border-[#7800B0] border-2 hover:bg-transparent text-white hover:text-[#7800B0] font-semibold px-5 py-2 rounded-md text-sm transition-all duration-300"
        >
          + Add New Listing
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="border border-gray-300 rounded-lg p-6 bg-white space-y-4"
        >
          {/* Main image upload UI */}
          <div className="w-full max-w-md my-2">
            <div className="border-2 border-dashed border-[#7800B0] rounded-lg flex flex-col items-center justify-center px-8 py-8 bg-white hover:shadow transition relative min-h-[220px]">
              {mainImagePreview ? (
                <div className="flex flex-col items-center gap-2 w-full">
                  <div className="relative w-full h-44">
                    <Image
                      src={mainImagePreview}
                      alt="Main Car"
                      fill
                      className="object-contain rounded-md border border-gray-200"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={removeMainImage}
                    className="mt-2 text-xs text-red-600 underline"
                  >
                    Remove file
                  </button>
                </div>
              ) : (
                <>
                  <FaCloud size={48} className="text-[#7800B0] mb-2" />
                  <div className="font-semibold text-base text-gray-800 mb-1 text-center">
                    Upload your file here
                  </div>
                  <div className="text-xs text-gray-500 mb-2 text-center">
                    Files supported: JPG, PNG, WebP
                  </div>
                  <label>
                    <div className="mb-2">
                      <span className="bg-[#7800B0] hover:bg-white text-white hover:text-[#7800B0] text-xs font-semibold py-2 px-7 rounded shadow border-2 border-[#7800B0] cursor-pointer transition-all duration-300">
                        BROWSE
                      </span>
                    </div>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleMainImageChange}
                      className="hidden"
                    />
                  </label>
                  <div className="my-1 font-bold text-gray-500">OR</div>
                  <div className="text-xs text-gray-400">Maximum size: 2MB</div>
                </>
              )}
            </div>
          </div>

          {/* Sub images */}
          {mainImagePreview && (
            <div className="flex flex-wrap gap-3 items-center pt-4">
              {subImagePreviews.map((img, idx) => (
                <div
                  key={idx}
                  className="relative w-20 h-20 border border-gray-500 rounded-md overflow-hidden flex items-center justify-center"
                >
                  <Image
                    src={img}
                    alt={`Sub ${idx}`}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => removeSubImage(idx)}
                    className="absolute top-1 right-1 bg-white text-black rounded-full w-4 h-4 text-[10px] font-bold hover:text-red-600 flex items-center justify-center shadow"
                    title="Remove"
                  >
                    ×
                  </button>
                </div>
              ))}
              <label className="w-20 h-20 border border-dashed border-gray-500 rounded-md flex items-center justify-center text-sm text-gray-500 cursor-pointer">
                +
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleSubImageChange}
                  className="hidden"
                />
              </label>
            </div>
          )}

          {/* Flat fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(formData).map(([key, val]) => {
              if (["condition"].includes(key)) return null;
              if (key === "year") {
                return (
                  <div key={key} className="flex flex-col gap-1">
                    <label
                      htmlFor={key}
                      className="text-black font-normal text-sm mb-1"
                    >
                      Year
                    </label>
                    <select
                      id={key}
                      name={key}
                      value={val}
                      onChange={handleInputChange}
                      className="border p-2 rounded text-sm text-black"
                    >
                      <option value="">Select Year</option>
                      {yearOptions.map((year) => (
                        <option key={year} value={year}>
                          {year}
                        </option>
                      ))}
                    </select>
                  </div>
                );
              }

              const prettyLabel = key
                .replace(/([A-Z])/g, " $1")
                .replace(/^./, (str) => str.toUpperCase());
              let placeholderText = prettyLabel;
              if (key === "price") placeholderText = "e.g. $20000";
              else if (key === "title")
                placeholderText = "e.g. Honda Civic 2025";
              else if (key === "make") placeholderText = "e.g. Honda";
              else if (key === "model") placeholderText = "e.g. CR-V";
              else if (key === "mileage") placeholderText = "e.g. 15000";
              else if (key === "engine") placeholderText = "e.g. V6 3.5L";
              else if (key === "horsepower") placeholderText = "e.g. 300hp";
              else if (key === "transmission")
                placeholderText = "e.g. Automatic";
              else if (key === "fuelType") placeholderText = "e.g. Gasoline";

              return (
                <div key={key} className="flex flex-col gap-1">
                  <label
                    htmlFor={key}
                    className="text-black font-normal text-sm mb-1"
                  >
                    {prettyLabel}
                  </label>
                  <input
                    id={key}
                    type="text"
                    name={key}
                    value={val}
                    placeholder={placeholderText}
                    onChange={handleInputChange}
                    className="border p-2 rounded text-sm text-black"
                  />
                </div>
              );
            })}
          </div>

          {/* Condition */}
          <div className="flex gap-6 items-center">
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input
                type="radio"
                name="condition"
                value="New"
                checked={formData.condition === "New"}
                onChange={handleInputChange}
                className="accent-[#7800B0]"
              />
              New
            </label>
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input
                type="radio"
                name="condition"
                value="Used"
                checked={formData.condition === "Used"}
                onChange={handleInputChange}
                className="accent-[#7800B0]"
              />
              Used
            </label>
          </div>

          {/* Overview */}
          <div className="grid grid-cols-5 gap-2 text-black">
            <div className="flex flex-col gap-1">
              <label
                htmlFor="trim"
                className="text-black font-normal text-sm mb-1"
              >
                Trim
              </label>
              <input
                type="text"
                name="trim"
                value={overview.trim}
                placeholder="e.g. Sport"
                onChange={handleOverviewChange}
                className="border p-2 rounded text-sm"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label
                htmlFor="vin"
                className="text-black font-normal text-sm mb-1"
              >
                VIN
              </label>
              <input
                type="text"
                name="vin"
                value={overview.vin}
                placeholder="e.g. 1HGCM82633A123456"
                onChange={handleOverviewChange}
                className="border p-2 rounded text-sm"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label
                htmlFor="stockNumber"
                className="text-black font-normal text-sm mb-1"
              >
                Stock #
              </label>
              <input
                type="text"
                name="stockNumber"
                value={overview.stockNumber}
                placeholder="e.g. 12345"
                onChange={handleOverviewChange}
                className="border p-2 rounded text-sm"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-black font-normal text-sm mb-1">
                Body Type
              </label>
              <div className="relative">
                {/* Dropdown Button */}
                <button
                  type="button"
                  className="w-full border p-2 rounded text-sm text-left flex items-center justify-between"
                  onClick={() => {
                    const dropdown =
                      document.getElementById("bodyType-dropdown");
                    const chevron = document.getElementById("chevron");
                    dropdown?.classList.toggle("hidden");
                    chevron?.classList.toggle("rotate-180");
                  }}
                >
                  <span>{overview.bodyType || "Select Body Type"}</span>
                  {/* Dropdown Chevron Icon - Points Down by Default, Rotates to Right When Open */}
                  <svg
                    id="chevron"
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 text-gray-600 transition-transform duration-200"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {/* Dropdown Options */}
                <ul
                  id="bodyType-dropdown"
                  className="absolute z-10 mt-1 w-full bg-white border rounded shadow-lg max-h-60 overflow-auto hidden"
                >
                  {[
                    "SUVs / Crossover",
                    "Sedans",
                    "Pickup Trucks",
                    "Coupes",
                    "Hatchbacks",
                    "Convertibles",
                    "Wagons",
                    "Minivans",
                  ].map((type) => (
                    <li key={type}>
                      <button
                        type="button"
                        className="w-full text-left px-4 py-2 text-sm hover:bg-[#7800B0] hover:text-white transition-colors"
                        onClick={() => {
                          setOverview((prev) => ({ ...prev, bodyType: type }));
                          document
                            .getElementById("bodyType-dropdown")
                            ?.classList.add("hidden");
                          document
                            .getElementById("chevron")
                            ?.classList.remove("rotate-90");
                        }}
                      >
                        {type}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Fuel Economy */}
          <div className="grid grid-cols-4 gap-2 text-black">
            <div className="flex flex-col gap-1">
              <label
                htmlFor="tankSize"
                className="text-black font-normal text-sm mb-1"
              >
                Tank Size
              </label>
              <input
                type="text"
                name="tankSize"
                value={fuelEconomy.tankSize}
                placeholder="e.g. 15.5 gallons"
                onChange={handleFuelEconomyChange}
                className="border p-2 rounded text-sm"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label
                htmlFor="city"
                className="text-black font-normal text-sm mb-1"
              >
                City MPG
              </label>
              <input
                type="text"
                name="city"
                value={fuelEconomy.city}
                placeholder="e.g. 25"
                onChange={handleFuelEconomyChange}
                className="border p-2 rounded text-sm"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label
                htmlFor="highway"
                className="text-black font-normal text-sm mb-1"
              >
                Highway MPG
              </label>
              <input
                type="text"
                name="highway"
                value={fuelEconomy.highway}
                placeholder="e.g. 30"
                onChange={handleFuelEconomyChange}
                className="border p-2 rounded text-sm"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label
                htmlFor="combined"
                className="text-black font-normal text-sm mb-1"
              >
                Combined MPG
              </label>
              <input
                type="text"
                name="combined"
                value={fuelEconomy.combined}
                placeholder="e.g. 27"
                onChange={handleFuelEconomyChange}
                className="border p-2 rounded text-sm"
              />
            </div>
          </div>

          {/* Measurements */}
          <div className="grid grid-cols-4 gap-2 text-black">
            <div className="flex flex-col gap-1">
              <label
                htmlFor="doors"
                className="text-black font-normal text-sm mb-1"
              >
                Doors
              </label>
              <input
                type="text"
                name="doors"
                value={measurements.doors}
                placeholder="e.g. 4"
                onChange={handleMeasurementsChange}
                className="border p-2 rounded text-sm"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label
                htmlFor="frontLegroom"
                className="text-black font-normal text-sm mb-1"
              >
                Front Legroom
              </label>
              <input
                type="text"
                name="frontLegroom"
                value={measurements.frontLegroom}
                placeholder="e.g. 42 inches"
                onChange={handleMeasurementsChange}
                className="border p-2 rounded text-sm"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label
                htmlFor="backLegroom"
                className="text-black font-normal text-sm mb-1"
              >
                Back Legroom
              </label>
              <input
                type="text"
                name="backLegroom"
                value={measurements.backLegroom}
                placeholder="e.g. 38 inches"
                onChange={handleMeasurementsChange}
                className="border p-2 rounded text-sm"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label
                htmlFor="cargoVolume"
                className="text-black font-normal text-sm mb-1"
              >
                Cargo Volume
              </label>
              <input
                type="text"
                name="cargoVolume"
                value={measurements.cargoVolume}
                placeholder="e.g. 15.5 cu ft"
                onChange={handleMeasurementsChange}
                className="border p-2 rounded text-sm"
              />
            </div>
          </div>

          {/* Safety */}
          <div className="col-span-full text-black">
            <label className="block text-sm font-medium">Safety Features</label>
            <div className="flex gap-4">
              {[
                "ABS Brakes",
                "Curtain Airbags",
                "Adaptive Cruise Control",
                "Driver Airbag",
                "Backup Camera",
                "Front Side Airbags",
                "Blind Spot Monitoring",
                "Passenger Airbag",
              ].map((item) => (
                <label key={item} className="flex items-center gap-1 text-sm">
                  <input
                    type="checkbox"
                    value={item}
                    checked={safety.includes(item)}
                    onChange={handleSafetyChange}
                  />{" "}
                  {item}
                </label>
              ))}
            </div>
          </div>

          {/* Options */}
          <div className="flex flex-col gap-1">
            <label
              htmlFor="options"
              className="text-black font-normal text-sm mb-1"
            >
              Options
            </label>
            <input
              type="text"
              id="options"
              value={optionsInput}
              onChange={(e) => setOptionsInput(e.target.value)}
              placeholder="e.g. Bluetooth, Backup Camera"
              className="border p-2 rounded text-sm text-black"
            />
          </div>

          {/* History */}
          <div className="grid grid-cols-3 gap-2 text-black">
            <div className="flex flex-col gap-1">
              <label
                htmlFor="accidentCount"
                className="text-black font-normal text-sm mb-1"
              >
                Accident Count
              </label>
              <input
                type="text"
                name="accidentCount"
                value={history.accidentCount}
                placeholder="e.g. 1"
                onChange={handleHistoryChange}
                className="border p-2 rounded text-sm"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label
                htmlFor="ownerCount"
                className="text-black font-normal text-sm mb-1"
              >
                Owner Count
              </label>
              <input
                type="text"
                name="ownerCount"
                value={history.ownerCount}
                placeholder="e.g. 2"
                onChange={handleHistoryChange}
                className="border p-2 rounded text-sm"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label
                htmlFor="hasCleanTitle"
                className="text-black font-normal text-sm mb-1"
              >
                Clean Title
              </label>
              <select
                name="hasCleanTitle"
                value={history.hasCleanTitle}
                onChange={handleHistoryChange}
                className="border p-2 rounded text-sm"
              >
                <option value="true">Clean Title</option>
                <option value="false">Not Clean Title</option>
              </select>
            </div>
          </div>

          {/* Safety Ratings */}
          <div className="grid grid-cols-4 gap-2 text-black">
            <div className="flex flex-col gap-1">
              <label
                htmlFor="overall"
                className="text-black font-normal text-sm mb-1"
              >
                Overall
              </label>
              <input
                type="text"
                name="overall"
                value={safetyRatings.overall}
                placeholder="e.g. 5"
                onChange={handleSafetyRatingsChange}
                className="border p-2 rounded text-sm"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label
                htmlFor="side"
                className="text-black font-normal text-sm mb-1"
              >
                Side
              </label>
              <input
                type="text"
                name="side"
                value={safetyRatings.side}
                placeholder="e.g. 4"
                onChange={handleSafetyRatingsChange}
                className="border p-2 rounded text-sm"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label
                htmlFor="frontal"
                className="text-black font-normal text-sm mb-1"
              >
                Frontal
              </label>
              <input
                type="text"
                name="frontal"
                value={safetyRatings.frontal}
                placeholder="e.g. 4"
                onChange={handleSafetyRatingsChange}
                className="border p-2 rounded text-sm"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label
                htmlFor="rollover"
                className="text-black font-normal text-sm mb-1"
              >
                Rollover
              </label>
              <input
                type="text"
                name="rollover"
                value={safetyRatings.rollover}
                placeholder="e.g. 4"
                onChange={handleSafetyRatingsChange}
                className="border p-2 rounded text-sm"
              />
            </div>
          </div>

          <div className="pt-4 flex justify-start">
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-[#7800B0] text-white font-semibold border-2 px-5 py-2 rounded-md text-sm hover:bg-transparent hover:text-[#7800B0] transition-all"
            >
              {isSubmitting ? "Submitting..." : "Submit Listing"}
            </button>
          </div>
        </form>
      )}

      {/* Search/Sort UI (non-functional placeholder) */}
      <div className="flex items-center justify-between gap-5">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-700 w-4 h-4" />
          <input
            placeholder="Search"
            className="pl-10 text-black w-full border-2 border-[#EEEEEE] bg-[#F8F8F8] p-2 rounded-xl"
          />
        </div>
        <div className="flex items-center space-x-2">
          <button className="flex items-center space-x-2 bg-transparent">
            <span className="text-sm text-black font-bold whitespace-nowrap">
              Sort by
            </span>
            <ChevronDown className="w-4 h-4 text-black font-bold" />
          </button>
        </div>
      </div>

      {/* Table */}
      <DealerListingTable
        listings={listings}
        loadingListings={loadingListings}
        onDelete={handleDeleteListing}
        onUpdate={handleUpdateListing}
      />
    </div>
  );
}

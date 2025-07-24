"use client";

import { useState } from "react";
import { Search, ChevronDown } from "lucide-react";
import { MdEdit } from "react-icons/md";
import { RiDeleteBin6Fill } from "react-icons/ri";
import Image from "next/image";
import { uploadToCloudinary } from "@/lib/cloudinary";
import { submitListing } from "@/lib/api";

export default function ListingManagement() {
  const [showForm, setShowForm] = useState(false);
  const [mainImageFile, setMainImageFile] = useState<File | null>(null);
  const [mainImagePreview, setMainImagePreview] = useState<string | null>(null);
  const [subImageFiles, setSubImageFiles] = useState<File[]>([]);
  const [subImagePreviews, setSubImagePreviews] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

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
    features: ""
  });

  // Nested object fields
  const [overview, setOverview] = useState({
    trim: "",
    condition: "Used",
    vin: "",
    stockNumber: "",
    bodyType: ""
  });
  const [fuelEconomy, setFuelEconomy] = useState({
    tankSize: "",
    city: "",
    highway: "",
    combined: ""
  });
  const [measurements, setMeasurements] = useState({
    doors: "",
    frontLegroom: "",
    backLegroom: "",
    cargoVolume: ""
  });
  const [history, setHistory] = useState({
    accidentCount: "",
    ownerCount: "",
    hasCleanTitle: "true"
  });
  const [safetyRatings, setSafetyRatings] = useState({
    overall: "",
    side: "",
    frontal: "",
    rollover: ""
  });

  // Array fields
  const [safety, setSafety] = useState<string[]>([]);
  const [options, setOptions] = useState<string[]>([]);
  const [optionsInput, setOptionsInput] = useState(""); // comma separated

  // ---- Dummy Table Data ----
  const listings = [
    { id: 1, vehicle: "2024 Honda Civic", seller: "John Doe", status: "Active", date: "May 21, 2021" },
    { id: 2, vehicle: "2021 Tesla Model S", seller: "Jane Smith", status: "Sold", date: "June 15, 2021" },
    { id: 3, vehicle: "2019 Ford Mustang", seller: "Mike Johnson", status: "Active", date: "July 10, 2021" },
    { id: 4, vehicle: "2020 BMW 3 Series", seller: "Sarah Lee", status: "Pending", date: "August 5, 2021" },
    { id: 5, vehicle: "2022 Audi A4", seller: "Robert Brown", status: "Active", date: "September 12, 2021" }
  ];

  // ---- HANDLERS ----
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  const handleOverviewChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setOverview(prev => ({ ...prev, [name]: value }));
  };
  const handleFuelEconomyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFuelEconomy(prev => ({ ...prev, [name]: value }));
  };
  const handleMeasurementsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setMeasurements(prev => ({ ...prev, [name]: value }));
  };
  const handleHistoryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setHistory(prev => ({ ...prev, [name]: value }));
  };
  const handleSafetyRatingsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSafetyRatings(prev => ({ ...prev, [name]: value }));
  };

  // Arrays
  const handleSafetyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    setSafety(prev =>
      checked ? [...prev, value] : prev.filter((item) => item !== value)
    );
  };

  // IMAGE HANDLERS
  const handleMainImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setMainImageFile(file);
      setMainImagePreview(URL.createObjectURL(file));
    }
  };
  const handleSubImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSubImageFiles(prev => [...prev, file]);
      setSubImagePreviews(prev => [...prev, URL.createObjectURL(file)]);
    }
  };
  const removeSubImage = (idx: number) => {
    setSubImageFiles(prev => prev.filter((_, i) => i !== idx));
    setSubImagePreviews(prev => prev.filter((_, i) => i !== idx));
  };
  const removeMainImage = () => {
    setMainImageFile(null);
    setMainImagePreview(null);
  };

  // SUBMIT
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      // Upload images
      let mainImageUrl = "";
      if (mainImageFile) mainImageUrl = await uploadToCloudinary(mainImageFile);

      let subImageUrls: string[] = [];
      for (const file of subImageFiles) {
        const url = await uploadToCloudinary(file);
        subImageUrls.push(url);
      }

      // JWT
      const token = localStorage.getItem("dealerToken");
      if (!token) {
        alert("You must be logged in to submit a listing.");
        setIsSubmitting(false);
        return;
      }

      // Parse options from comma-separated
      const parsedOptions = optionsInput.split(",").map(s => s.trim()).filter(Boolean);

      // Build payload matching backend/Postman
      const payload = {
        ...formData,
        year: formData.year ? Number(formData.year) : null,
        price: formData.price ? Number(formData.price) : null,
        averageprice: formData.averageprice ? Number(formData.averageprice) : null,
        mainImage: mainImageUrl,
        subImages: subImageUrls,
        images: [mainImageUrl, ...subImageUrls].filter(Boolean),
        overview: {
          ...overview,
        },
        fuelEconomy: {
          ...fuelEconomy,
        },
        measurements: {
          ...measurements,
        },
        safety,
        options: parsedOptions,
        history: {
          accidentCount: history.accidentCount ? Number(history.accidentCount) : 0,
          ownerCount: history.ownerCount ? Number(history.ownerCount) : 0,
          hasCleanTitle: history.hasCleanTitle === "true" || history.hasCleanTitle === true,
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

      await submitListing(payload, token);

      alert("Listing submitted!");
      // Reset everything
      setFormData({
        title: "", year: "", make: "", model: "", price: "", averageprice: "", originalPrice: "",
        mileage: "", engine: "", horsepower: "", drivetrain: "", transmission: "", fuelType: "",
        mpg: "", exteriorColor: "", interiorColor: "", condition: "Used", location: "", deal: "",
        dealAmountBelowMarket: "", sponsored: "", features: ""
      });
      setOverview({ trim: "", condition: "Used", vin: "", stockNumber: "", bodyType: "" });
      setFuelEconomy({ tankSize: "", city: "", highway: "", combined: "" });
      setMeasurements({ doors: "", frontLegroom: "", backLegroom: "", cargoVolume: "" });
      setHistory({ accidentCount: "", ownerCount: "", hasCleanTitle: "true" });
      setSafetyRatings({ overall: "", side: "", frontal: "", rollover: "" });
      setSafety([]); setOptions([]); setOptionsInput("");
      setMainImageFile(null); setMainImagePreview(null);
      setSubImageFiles([]); setSubImagePreviews([]);
      setShowForm(false);
    } catch (err: any) {
      alert("Error: " + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  // ---- RENDER ----
  return (
    <div className="flex-1 p-6 space-y-6">
      <div className="flex justify-start">
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-[#7800B0] border-[#7800B0] border hover:bg-transparent text-white hover:text-[#7800B0] font-semibold px-5 py-2 rounded-md text-sm transition-all duration-300"
        >
          + Add New Listing
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="border border-gray-300 rounded-lg p-6 bg-white space-y-4">
          {/* Image Upload */}
          <div className="relative w-full max-w-xs h-48 border border-gray-300 rounded-md flex items-center justify-center overflow-hidden">
            {mainImagePreview ? (
              <>
                <Image
                  src={mainImagePreview}
                  alt="Main Car"
                  fill
                  unoptimized
                  className="object-contain"
                />
                <button
                  onClick={removeMainImage}
                  type="button"
                  className="absolute top-2 right-2 bg-white text-black rounded-full w-5 h-5 text-xs font-bold hover:text-red-600 flex items-center justify-center shadow"
                  title="Remove"
                >
                  ×
                </button>
              </>
            ) : (
              <label className="text-gray-400 text-sm cursor-pointer">
                Upload Car Image
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleMainImageChange}
                  className="hidden"
                />
              </label>
            )}
          </div>
          {mainImagePreview && (
            <div className="flex flex-wrap gap-3 items-center pt-4">
              {subImagePreviews.map((img, idx) => (
                <div
                  key={idx}
                  className="relative w-20 h-20 border border-gray-300 rounded-md overflow-hidden flex items-center justify-center"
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
              <label className="w-20 h-20 border border-dashed border-gray-400 rounded-md flex items-center justify-center text-sm text-gray-500 cursor-pointer">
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
            {/* BASIC STRING/NUMBER INPUTS */}
            {Object.entries(formData).map(([key, val]) => {
              if (["condition"].includes(key)) return null;
              return (
                <input
                  key={key}
                  type="text"
                  name={key}
                  value={val}
                  placeholder={key.charAt(0).toUpperCase() + key.slice(1)}
                  onChange={handleInputChange}
                  className="border p-2 rounded text-sm"
                />
              );
            })}
          </div>
          {/* Radio for Condition */}
          <div className="flex gap-6 items-center">
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input type="radio" name="condition" value="New" checked={formData.condition === "New"} onChange={handleInputChange} className="accent-[#7800B0]" />
              New
            </label>
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input type="radio" name="condition" value="Used" checked={formData.condition === "Used"} onChange={handleInputChange} className="accent-[#7800B0]" />
              Used
            </label>
          </div>
          {/* Overview */}
          <div className="grid grid-cols-5 gap-2">
            <input type="text" name="trim" value={overview.trim} placeholder="Trim" onChange={handleOverviewChange} className="border p-2 rounded text-sm" />
            <input type="text" name="vin" value={overview.vin} placeholder="VIN" onChange={handleOverviewChange} className="border p-2 rounded text-sm" />
            <input type="text" name="stockNumber" value={overview.stockNumber} placeholder="Stock #" onChange={handleOverviewChange} className="border p-2 rounded text-sm" />
            <input type="text" name="bodyType" value={overview.bodyType} placeholder="Body Type" onChange={handleOverviewChange} className="border p-2 rounded text-sm" />
          </div>
          {/* Fuel Economy */}
          <div className="grid grid-cols-4 gap-2">
            <input type="text" name="tankSize" value={fuelEconomy.tankSize} placeholder="Tank Size" onChange={handleFuelEconomyChange} className="border p-2 rounded text-sm" />
            <input type="text" name="city" value={fuelEconomy.city} placeholder="City MPG" onChange={handleFuelEconomyChange} className="border p-2 rounded text-sm" />
            <input type="text" name="highway" value={fuelEconomy.highway} placeholder="Highway MPG" onChange={handleFuelEconomyChange} className="border p-2 rounded text-sm" />
            <input type="text" name="combined" value={fuelEconomy.combined} placeholder="Combined MPG" onChange={handleFuelEconomyChange} className="border p-2 rounded text-sm" />
          </div>
          {/* Measurements */}
          <div className="grid grid-cols-4 gap-2">
            <input type="text" name="doors" value={measurements.doors} placeholder="Doors" onChange={handleMeasurementsChange} className="border p-2 rounded text-sm" />
            <input type="text" name="frontLegroom" value={measurements.frontLegroom} placeholder="Front Legroom" onChange={handleMeasurementsChange} className="border p-2 rounded text-sm" />
            <input type="text" name="backLegroom" value={measurements.backLegroom} placeholder="Back Legroom" onChange={handleMeasurementsChange} className="border p-2 rounded text-sm" />
            <input type="text" name="cargoVolume" value={measurements.cargoVolume} placeholder="Cargo Volume" onChange={handleMeasurementsChange} className="border p-2 rounded text-sm" />
          </div>
          {/* Safety */}
          <div className="col-span-full">
            <label className="block text-sm font-medium">Safety Features</label>
            <div className="flex gap-4">
              {["ABS", "Airbags", "Traction Control", "Blind Spot Monitor", "Lane Keep Assist"].map(item => (
                <label key={item} className="flex items-center gap-1 text-sm">
                  <input
                    type="checkbox"
                    value={item}
                    checked={safety.includes(item)}
                    onChange={handleSafetyChange}
                  /> {item}
                </label>
              ))}
            </div>
          </div>
          {/* Options (comma separated) */}
          <input
            type="text"
            value={optionsInput}
            onChange={e => setOptionsInput(e.target.value)}
            placeholder="Options (comma separated, e.g. Bluetooth, Backup Camera)"
            className="border p-2 rounded text-sm"
          />
          {/* History */}
          <div className="grid grid-cols-3 gap-2">
            <input type="text" name="accidentCount" value={history.accidentCount} placeholder="Accident Count" onChange={handleHistoryChange} className="border p-2 rounded text-sm" />
            <input type="text" name="ownerCount" value={history.ownerCount} placeholder="Owner Count" onChange={handleHistoryChange} className="border p-2 rounded text-sm" />
            <select name="hasCleanTitle" value={history.hasCleanTitle} onChange={handleHistoryChange} className="border p-2 rounded text-sm">
              <option value="true">Clean Title</option>
              <option value="false">Not Clean Title</option>
            </select>
          </div>
          {/* Safety Ratings */}
          <div className="grid grid-cols-4 gap-2">
            <input type="text" name="overall" value={safetyRatings.overall} placeholder="Overall" onChange={handleSafetyRatingsChange} className="border p-2 rounded text-sm" />
            <input type="text" name="side" value={safetyRatings.side} placeholder="Side" onChange={handleSafetyRatingsChange} className="border p-2 rounded text-sm" />
            <input type="text" name="frontal" value={safetyRatings.frontal} placeholder="Frontal" onChange={handleSafetyRatingsChange} className="border p-2 rounded text-sm" />
            <input type="text" name="rollover" value={safetyRatings.rollover} placeholder="Rollover" onChange={handleSafetyRatingsChange} className="border p-2 rounded text-sm" />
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

      {/* Search/Sort UI */}
      <div className="flex items-center justify-between gap-5">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-700 w-4 h-4" />
          <input
            placeholder="Search"
            className="pl-10 text-black w-full border-2 border-[#EEEEEE] bg-[#F8F8F8] p-2 rounded-xl"
          />
        </div>
        <div className="flex items-center space-x-2">
          <button className="flex items-center space-x-2 bg-transparent">
            <span className="text-sm text-black font-bold whitespace-nowrap">Sort by</span>
            <ChevronDown className="w-4 h-4 text-black font-bold" />
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-[#F8F8F8] rounded-lg border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">Listings</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#EFF4FA]">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-bold text-[#8F9BB3] uppercase tracking-wider">Vehicle</th>
                <th className="px-6 py-3 text-left text-xs font-bold text-[#8F9BB3] uppercase tracking-wider">Seller</th>
                <th className="px-6 py-3 text-left text-xs font-bold text-[#8F9BB3] uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-bold text-[#8F9BB3] uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-bold text-[#8F9BB3] uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="bg-[#F8F8F8] divide-y divide-gray-200">
              {listings.map((listing) => (
                <tr key={listing.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{listing.vehicle}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{listing.seller}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-sm font-semibold rounded-full ${
                      listing.status === "Active" ? "text-[#81C926]" :
                        listing.status === "Sold" ? "text-[#FF5733]" :
                          "text-[#F1C232]"
                    }`}>
                      {listing.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{listing.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex items-center space-x-2">
                      <button className="p-1">
                        <MdEdit className="w-6 h-6 text-[#444444] hover:text-gray-400" />
                      </button>
                      <button className="p-1">
                        <RiDeleteBin6Fill className="w-6 h-6 text-[#444444] hover:text-red-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

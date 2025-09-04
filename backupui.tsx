"use client";

import { useState, useEffect } from "react";
import {
  Search,
  ChevronDown,
  Upload,
  X,
  Plus,
  Car,
  Camera,
  FileText,
  Shield,
  Gauge,
  Settings,
  Edit,
  Trash2,
} from "lucide-react";
import Image from "next/image";

// keep your real implementations
import { uploadToCloudinary } from "@/lib/cloudinary";
import {
  submitListing,
  fetchMyListings,
  deleteListing,
  updateListing,
} from "@/lib/api";

// Styled inline table to match the requested UI exactly
const DealerListingTable = ({
  listings,
  loadingListings,
  onDelete,
  onUpdate,
}: {
  listings: any[];
  loadingListings: boolean;
  onDelete: (id: string) => void;
  onUpdate: (data: any) => void;
}) => {
  if (loadingListings) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  if (listings.length === 0) {
    return (
      <div className="text-center py-12">
        <Car className="w-12 h-12 text-slate-400 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-slate-900 mb-2">
          No listings yet
        </h3>
        <p className="text-slate-500">
          Create your first vehicle listing to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-slate-200">
            <th className="text-left py-3 px-4 font-semibold text-slate-900">
              Vehicle
            </th>
            <th className="text-left py-3 px-4 font-semibold text-slate-900">
              Price
            </th>
            <th className="text-left py-3 px-4 font-semibold text-slate-900">
              Mileage
            </th>
            <th className="text-left py-3 px-4 font-semibold text-slate-900">
              Condition
            </th>
            <th className="text-right py-3 px-4 font-semibold text-slate-900">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {listings.map((listing) => (
            <tr
              key={listing.id}
              className="border-b border-slate-100 hover:bg-slate-50"
            >
              <td className="py-4 px-4">
                <div className="flex items-center gap-3">
                  <div className="w-16 h-12 rounded-lg overflow-hidden bg-slate-100">
                    <Image
                      src={
                        listing.mainImage ||
                        "/placeholder.svg?height=48&width=64&query=car"
                      }
                      alt={listing.title || "Vehicle"}
                      width={64}
                      height={48}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">
                      {listing.title || `${listing.year} ${listing.make} ${listing.model}`}
                    </h4>
                    <p className="text-sm text-slate-500">
                      {listing.year} {listing.make} {listing.model}
                    </p>
                  </div>
                </div>
              </td>
              <td className="py-4 px-4">
                <span className="font-semibold text-slate-900">
                  {typeof listing.price === "number"
                    ? `$${listing.price.toLocaleString()}`
                    : listing.price}
                </span>
              </td>
              <td className="py-4 px-4">
                <span className="text-slate-700">
                  {listing.mileage ? `${listing.mileage} miles` : "—"}
                </span>
              </td>
              <td className="py-4 px-4">
                <span
                  className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                    listing.condition === "New"
                      ? "bg-green-100 text-green-800"
                      : "bg-blue-100 text-blue-800"
                  }`}
                >
                  {listing.condition || "Used"}
                </span>
              </td>
              <td className="py-4 px-4">
                <div className="flex items-center justify-end gap-2">
                  <button
                    onClick={() => onUpdate(listing)}
                    className="p-2 text-slate-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onDelete(String(listing.id))}
                    className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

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
      await deleteListing(String(listingId)); // normalize to string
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">
              Vehicle Listings
            </h1>
            <p className="text-slate-600">
              Manage your inventory and create new listings
            </p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add New Listing
          </button>
        </div>

        {showForm && (
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
            <div className="bg-gradient-to-r from-purple-600 to-purple-700 px-8 py-6">
              <div className="flex items-center gap-3">
                <Car className="w-6 h-6 text-white" />
                <h2 className="text-2xl font-bold text-white">
                  Create New Listing
                </h2>
              </div>
              <p className="text-purple-100 mt-2">
                Fill in the details below to create your vehicle listing
              </p>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-8">
              {/* Images */}
              <div className="bg-slate-50 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-6">
                  <Camera className="w-5 h-5 text-purple-600" />
                  <h3 className="text-lg font-semibold text-slate-900">
                    Vehicle Images
                  </h3>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Main image upload */}
                  <div className="space-y-3">
                    <label className="text-sm font-medium text-slate-700">
                      Main Image *
                    </label>
                    <div className="border-2 border-dashed border-purple-300 rounded-xl bg-white hover:bg-purple-50 transition-colors duration-200 min-h-[280px] flex flex-col items-center justify-center p-6">
                      {mainImagePreview ? (
                        <div className="w-full space-y-4">
                          <div className="relative w-full h-48 rounded-lg overflow-hidden">
                            <Image
                              src={mainImagePreview || "/placeholder.svg"}
                              alt="Main Vehicle"
                              fill
                              className="object-cover"
                            />
                          </div>
                          <button
                            type="button"
                            onClick={removeMainImage}
                            className="w-full text-sm text-red-600 hover:text-red-700 font-medium flex items-center justify-center gap-2"
                          >
                            <X className="w-4 h-4" />
                            Remove Image
                          </button>
                        </div>
                      ) : (
                        <div className="text-center space-y-4">
                          <Upload className="w-12 h-12 text-purple-400 mx-auto" />
                          <div>
                            <h4 className="font-semibold text-slate-900 mb-1">
                              Upload Main Image
                            </h4>
                            <p className="text-sm text-slate-500 mb-4">
                              JPG, PNG, WebP up to 2MB
                            </p>
                          </div>
                          <label className="inline-block">
                            <span className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-6 rounded-lg cursor-pointer transition-colors duration-200">
                              Choose File
                            </span>
                            <input
                              type="file"
                              accept="image/jpeg,image/png,image/webp"
                              onChange={handleMainImageChange}
                              className="hidden"
                            />
                          </label>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Additional images */}
                  {mainImagePreview && (
                    <div className="space-y-3">
                      <label className="text-sm font-medium text-slate-700">
                        Additional Images
                      </label>
                      <div className="grid grid-cols-3 gap-3">
                        {subImagePreviews.map((img, idx) => (
                          <div
                            key={idx}
                            className="relative aspect-square rounded-lg overflow-hidden border-2 border-slate-200"
                          >
                            <Image
                              src={img || "/placeholder.svg"}
                              alt={`Additional ${idx + 1}`}
                              fill
                              className="object-cover"
                            />
                            <button
                              type="button"
                              onClick={() => removeSubImage(idx)}
                              className="absolute top-1 right-1 bg-red-500 hover:bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs transition-colors"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                        <label className="aspect-square border-2 border-dashed border-slate-300 rounded-lg flex items-center justify-center cursor-pointer hover:border-purple-400 hover:bg-purple-50 transition-colors">
                          <Plus className="w-6 h-6 text-slate-400" />
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleSubImageChange}
                            className="hidden"
                          />
                        </label>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Basic Info */}
              <div className="bg-slate-50 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-6">
                  <FileText className="w-5 h-5 text-purple-600" />
                  <h3 className="text-lg font-semibold text-slate-900">
                    Basic Information
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {Object.entries(formData).map(([key, val]) => {
                    if (["condition"].includes(key)) return null;
                    if (key === "year") {
                      return (
                        <div key={key} className="space-y-2">
                          <label
                            htmlFor={key}
                            className="text-sm font-medium text-slate-700"
                          >
                            Year *
                          </label>
                          <select
                            id={key}
                            name={key}
                            value={val}
                            onChange={handleInputChange}
                            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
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
                    if (key === "price") placeholderText = "e.g. $20,000";
                    else if (key === "title")
                      placeholderText = "e.g. Honda Civic 2025";
                    else if (key === "make") placeholderText = "e.g. Honda";
                    else if (key === "model") placeholderText = "e.g. CR-V";
                    else if (key === "mileage") placeholderText = "e.g. 15,000";
                    else if (key === "engine") placeholderText = "e.g. V6 3.5L";
                    else if (key === "horsepower") placeholderText = "e.g. 300hp";
                    else if (key === "transmission")
                      placeholderText = "e.g. Automatic";
                    else if (key === "fuelType")
                      placeholderText = "e.g. Gasoline";

                    return (
                      <div key={key} className="space-y-2">
                        <label
                          htmlFor={key}
                          className="text-sm font-medium text-slate-700"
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
                          className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                        />
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 pt-6 border-t border-slate-200">
                  <label className="text-sm font-medium text-slate-700 mb-3 block">
                    Condition
                  </label>
                  <div className="flex gap-6">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="condition"
                        value="New"
                        checked={formData.condition === "New"}
                        onChange={handleInputChange}
                        className="w-4 h-4 text-purple-600 focus:ring-purple-500"
                      />
                      <span className="text-sm font-medium text-slate-700">
                        New
                      </span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="condition"
                        value="Used"
                        checked={formData.condition === "Used"}
                        onChange={handleInputChange}
                        className="w-4 h-4 text-purple-600 focus:ring-purple-500"
                      />
                      <span className="text-sm font-medium text-slate-700">
                        Used
                      </span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Overview */}
              <div className="bg-slate-50 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-6">
                  <Settings className="w-5 h-5 text-purple-600" />
                  <h3 className="text-lg font-semibold text-slate-900">
                    Vehicle Overview
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <label
                      htmlFor="trim"
                      className="text-sm font-medium text-slate-700"
                    >
                      Trim
                    </label>
                    <input
                      type="text"
                      name="trim"
                      value={overview.trim}
                      placeholder="e.g. Sport"
                      onChange={handleOverviewChange}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="vin"
                      className="text-sm font-medium text-slate-700"
                    >
                      VIN
                    </label>
                    <input
                      type="text"
                      name="vin"
                      value={overview.vin}
                      placeholder="e.g. 1HGCM82633A123456"
                      onChange={handleOverviewChange}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="stockNumber"
                      className="text-sm font-medium text-slate-700"
                    >
                      Stock #
                    </label>
                    <input
                      type="text"
                      name="stockNumber"
                      value={overview.stockNumber}
                      placeholder="e.g. 12345"
                      onChange={handleOverviewChange}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">
                      Body Type
                    </label>
                    <div className="relative">
                      <button
                        type="button"
                        className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm text-left flex items-center justify-between focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                        onClick={() => {
                          const dropdown =
                            document.getElementById("bodyType-dropdown");
                          const chevron = document.getElementById("chevron");
                          dropdown?.classList.toggle("hidden");
                          chevron?.classList.toggle("rotate-180");
                        }}
                      >
                        <span
                          className={
                            overview.bodyType ? "text-slate-900" : "text-slate-500"
                          }
                        >
                          {overview.bodyType || "Select Body Type"}
                        </span>
                        <ChevronDown
                          id="chevron"
                          className="w-4 h-4 text-slate-400 transition-transform duration-200"
                        />
                      </button>
                      <ul
                        id="bodyType-dropdown"
                        className="absolute z-10 mt-1 w-full bg-white border border-slate-300 rounded-lg shadow-lg max-h-60 overflow-auto hidden"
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
                              className="w-full text-left px-3 py-2 text-sm hover:bg-purple-50 hover:text-purple-700 transition-colors"
                              onClick={() => {
                                setOverview((prev) => ({
                                  ...prev,
                                  bodyType: type,
                                }));
                                document
                                  .getElementById("bodyType-dropdown")
                                  ?.classList.add("hidden");
                                document
                                  .getElementById("chevron")
                                  ?.classList.remove("rotate-180");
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
              </div>

              {/* Fuel Economy */}
              <div className="bg-slate-50 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-6">
                  <Gauge className="w-5 h-5 text-purple-600" />
                  <h3 className="text-lg font-semibold text-slate-900">
                    Fuel Economy
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <label
                      htmlFor="tankSize"
                      className="text-sm font-medium text-slate-700"
                    >
                      Tank Size
                    </label>
                    <input
                      type="text"
                      name="tankSize"
                      value={fuelEconomy.tankSize}
                      placeholder="e.g. 15.5 gallons"
                      onChange={handleFuelEconomyChange}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="city"
                      className="text-sm font-medium text-slate-700"
                    >
                      City MPG
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={fuelEconomy.city}
                      placeholder="e.g. 25"
                      onChange={handleFuelEconomyChange}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="highway"
                      className="text-sm font-medium text-slate-700"
                    >
                      Highway MPG
                    </label>
                    <input
                      type="text"
                      name="highway"
                      value={fuelEconomy.highway}
                      placeholder="e.g. 30"
                      onChange={handleFuelEconomyChange}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="combined"
                      className="text-sm font-medium text-slate-700"
                    >
                      Combined MPG
                    </label>
                    <input
                      type="text"
                      name="combined"
                      value={fuelEconomy.combined}
                      placeholder="e.g. 27"
                      onChange={handleFuelEconomyChange}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Measurements */}
              <div className="bg-slate-50 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-6">
                  Vehicle Measurements
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <label
                      htmlFor="doors"
                      className="text-sm font-medium text-slate-700"
                    >
                      Doors
                    </label>
                    <input
                      type="text"
                      name="doors"
                      value={measurements.doors}
                      placeholder="e.g. 4"
                      onChange={handleMeasurementsChange}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="frontLegroom"
                      className="text-sm font-medium text-slate-700"
                    >
                      Front Legroom
                    </label>
                    <input
                      type="text"
                      name="frontLegroom"
                      value={measurements.frontLegroom}
                      placeholder="e.g. 42 inches"
                      onChange={handleMeasurementsChange}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="backLegroom"
                      className="text-sm font-medium text-slate-700"
                    >
                      Back Legroom
                    </label>
                    <input
                      type="text"
                      name="backLegroom"
                      value={measurements.backLegroom}
                      placeholder="e.g. 38 inches"
                      onChange={handleMeasurementsChange}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="cargoVolume"
                      className="text-sm font-medium text-slate-700"
                    >
                      Cargo Volume
                    </label>
                    <input
                      type="text"
                      name="cargoVolume"
                      value={measurements.cargoVolume}
                      placeholder="e.g. 15.5 cu ft"
                      onChange={handleMeasurementsChange}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Safety Features */}
              <div className="bg-slate-50 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-6">
                  <Shield className="w-5 h-5 text-purple-600" />
                  <h3 className="text-lg font-semibold text-slate-900">
                    Safety Features
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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
                    <label
                      key={item}
                      className="flex items-center gap-3 cursor-pointer p-3 rounded-lg hover:bg-white transition-colors"
                    >
                      <input
                        type="checkbox"
                        value={item}
                        checked={safety.includes(item)}
                        onChange={handleSafetyChange}
                        className="w-4 h-4 text-purple-600 focus:ring-purple-500 rounded"
                      />
                      <span className="text-sm font-medium text-slate-700">
                        {item}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Options */}
              <div className="bg-slate-50 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-6">
                  Additional Options
                </h3>
                <div className="space-y-2">
                  <label
                    htmlFor="options"
                    className="text-sm font-medium text-slate-700"
                  >
                    Options (comma-separated)
                  </label>
                  <input
                    type="text"
                    id="options"
                    value={optionsInput}
                    onChange={(e) => setOptionsInput(e.target.value)}
                    placeholder="e.g. Bluetooth, Backup Camera, Leather Seats"
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {/* History */}
              <div className="bg-slate-50 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-6">
                  Vehicle History
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <label
                      htmlFor="accidentCount"
                      className="text-sm font-medium text-slate-700"
                    >
                      Accident Count
                    </label>
                    <input
                      type="text"
                      name="accidentCount"
                      value={history.accidentCount}
                      placeholder="e.g. 0"
                      onChange={handleHistoryChange}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="ownerCount"
                      className="text-sm font-medium text-slate-700"
                    >
                      Previous Owners
                    </label>
                    <input
                      type="text"
                      name="ownerCount"
                      value={history.ownerCount}
                      placeholder="e.g. 1"
                      onChange={handleHistoryChange}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="hasCleanTitle"
                      className="text-sm font-medium text-slate-700"
                    >
                      Title Status
                    </label>
                    <select
                      name="hasCleanTitle"
                      value={history.hasCleanTitle}
                      onChange={handleHistoryChange}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    >
                      <option value="true">Clean Title</option>
                      <option value="false">Not Clean Title</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Safety Ratings */}
              <div className="bg-slate-50 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-6">
                  Safety Ratings
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <label
                      htmlFor="overall"
                      className="text-sm font-medium text-slate-700"
                    >
                      Overall Rating
                    </label>
                    <input
                      type="text"
                      name="overall"
                      value={safetyRatings.overall}
                      placeholder="e.g. 5"
                      onChange={handleSafetyRatingsChange}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="side"
                      className="text-sm font-medium text-slate-700"
                    >
                      Side Impact
                    </label>
                    <input
                      type="text"
                      name="side"
                      value={safetyRatings.side}
                      placeholder="e.g. 4"
                      onChange={handleSafetyRatingsChange}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="frontal"
                      className="text-sm font-medium text-slate-700"
                    >
                      Frontal Crash
                    </label>
                    <input
                      type="text"
                      name="frontal"
                      value={safetyRatings.frontal}
                      placeholder="e.g. 4"
                      onChange={handleSafetyRatingsChange}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="rollover"
                      className="text-sm font-medium text-slate-700"
                    >
                      Rollover
                    </label>
                    <input
                      type="text"
                      name="rollover"
                      value={safetyRatings.rollover}
                      placeholder="e.g. 4"
                      onChange={handleSafetyRatingsChange}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-6 border-t border-slate-200">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 disabled:from-slate-400 disabled:to-slate-500 text-white font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Creating Listing..." : "Create Listing"}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Listings block with search/sort bar matching requested UI */}
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-200">
            <h2 className="text-xl font-bold text-slate-900 mb-4">
              Your Listings
            </h2>
            <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input
                  placeholder="Search listings..."
                  className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-xl bg-slate-50 focus:bg-white focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                />
              </div>
              <button className="flex items-center gap-2 px-4 py-3 border border-slate-300 rounded-xl hover:bg-slate-50 transition-colors">
                <span className="text-sm font-medium text-slate-700">
                  Sort by
                </span>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </button>
            </div>
          </div>

          <div className="p-6">
            <DealerListingTable
              listings={listings}
              loadingListings={loadingListings}
              onDelete={handleDeleteListing}
              onUpdate={handleUpdateListing}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

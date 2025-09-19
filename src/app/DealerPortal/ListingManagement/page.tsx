"use client";
import { useEffect, useMemo, useState } from "react";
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
  Scale3d,
  RectangleEllipsis,
  History,
  Star,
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

/* ============================================================================
   Reusable ListingForm (used for both Create AND Edit)
   ========================================================================== */
type ListingFormProps = {
  mode: "create" | "edit";
  initialListing?: any | null;
  onCancel: () => void;
  onSaved: () => Promise<void>;
  hideHeader?: boolean;
  compact?: boolean;
};

function ListingForm({
  mode,
  initialListing,
  onCancel,
  onSaved,
  hideHeader,
  compact,
}: ListingFormProps) {
  const isEdit = mode === "edit";
  const MAX_IMAGE_SIZE = 2 * 1024 * 1024;

  // -------------------- STATE --------------------
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Main image state: existing vs new
  const [existingMainImageUrl, setExistingMainImageUrl] = useState<string | null>(null);
  const [mainImageFile, setMainImageFile] = useState<File | null>(null);
  const [mainImagePreview, setMainImagePreview] = useState<string | null>(null);

  // Sub images: existing vs new
  const [existingSubImages, setExistingSubImages] = useState<string[]>([]);
  const [newSubImageFiles, setNewSubImageFiles] = useState<File[]>([]);
  const [newSubImagePreviews, setNewSubImagePreviews] = useState<string[]>([]);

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
    location: "",
    deal: "",
    dealAmountBelowMarket: "",
    sponsored: "",
    features: "",
  });

  // Nested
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

  const [safety, setSafety] = useState<string[]>([]);
  const [optionsInput, setOptionsInput] = useState("");

  // Prefill in edit mode
  useEffect(() => {
    if (!isEdit || !initialListing) return;
    const L = initialListing;

    // flat
    setFormData({
      title: L.title ?? "",
      year: L.year ?? "",
      make: L.make ?? "",
      model: L.model ?? "",
      price: L.price ?? "",
      averageprice: L.averageprice ?? "",
      originalPrice: L.originalPrice ?? "",
      mileage: L.mileage ?? "",
      engine: L.engine ?? "",
      horsepower: L.horsepower ?? "",
      drivetrain: L.drivetrain ?? "",
      transmission: L.transmission ?? "",
      fuelType: L.fuelType ?? "",
      mpg: L.mpg ?? "",
      exteriorColor: L.exteriorColor ?? "",
      interiorColor: L.interiorColor ?? "",
      location: L.location ?? "",
      deal: L.deal ?? "",
      dealAmountBelowMarket: L.dealAmountBelowMarket ?? "",
      sponsored: L.sponsored ?? "",
      features: L.features ?? "",
    });

    // condition (back-compat)
    setOverview({
      trim: L.overview?.trim ?? "",
      condition: L.overview?.condition ?? (L.condition ?? "Used"),
      vin: L.overview?.vin ?? "",
      stockNumber: L.overview?.stockNumber ?? "",
      bodyType: L.overview?.bodyType ?? "",
    });

    setFuelEconomy({
      tankSize: L.fuelEconomy?.tankSize ?? "",
      city: L.fuelEconomy?.city ?? "",
      highway: L.fuelEconomy?.highway ?? "",
      combined: L.fuelEconomy?.combined ?? "",
    });

    setMeasurements({
      doors: L.measurements?.doors ?? "",
      frontLegroom: L.measurements?.frontLegroom ?? "",
      backLegroom: L.measurements?.backLegroom ?? "",
      cargoVolume: L.measurements?.cargoVolume ?? "",
    });

    setHistory({
      accidentCount:
        L.history?.accidentCount !== undefined
          ? String(L.history.accidentCount)
          : "",
      ownerCount:
        L.history?.ownerCount !== undefined ? String(L.history.ownerCount) : "",
      hasCleanTitle:
        L.history?.hasCleanTitle !== undefined
          ? String(L.history.hasCleanTitle)
          : "true",
    });

    setSafetyRatings({
      overall:
        L.safetyRatings?.overall !== undefined
          ? String(L.safetyRatings.overall)
          : "",
      side:
        L.safetyRatings?.side !== undefined ? String(L.safetyRatings.side) : "",
      frontal:
        L.safetyRatings?.frontal !== undefined
          ? String(L.safetyRatings.frontal)
          : "",
      rollover:
        L.safetyRatings?.rollover !== undefined
          ? String(L.safetyRatings.rollover)
          : "",
    });

    setSafety(L.safety ?? []);
    setOptionsInput(Array.isArray(L.options) ? L.options.join(", ") : "");

    // --- IMAGE HANDLING (BACKWARD COMPATIBLE) ---
    // Prefer structured fields; fall back to legacy `images`
    let mainImg: string | null = L.mainImage || null;
    let subImgs: string[] = Array.isArray(L.subImages) ? L.subImages : [];

    if (!mainImg && Array.isArray(L.images) && L.images.length > 0) {
      mainImg = L.images[0] || null;
      subImgs = L.images.slice(1);
    }

    setExistingMainImageUrl(mainImg ?? null);
    setMainImagePreview(mainImg ?? null);
    setExistingSubImages(subImgs);
    setMainImageFile(null);
    setNewSubImageFiles([]);
    setNewSubImagePreviews([]);
  }, [isEdit, initialListing]);

  // ------------------------------- Handlers ---------------------------------
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

  const handleOverviewChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setOverview((p) => ({ ...p, [name]: value }));
  };

  const handleFuelEconomyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFuelEconomy((p) => ({ ...p, [name]: value }));
  };

  const handleMeasurementsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setMeasurements((p) => ({ ...p, [name]: value }));
  };

  const handleHistoryChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setHistory((p) => ({ ...p, [name]: value }));
  };

  const handleSafetyRatingsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSafetyRatings((p) => ({ ...p, [name]: value }));
  };

  const handleSafetyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    setSafety((prev) =>
      checked ? [...prev, value] : prev.filter((s) => s !== value)
    );
  };

  // -------- Images
  const handleMainImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (f.size > MAX_IMAGE_SIZE) {
      alert("File too large! Maximum size is 2MB.");
      return;
    }
    setMainImageFile(f);
    setMainImagePreview(URL.createObjectURL(f));
    // When choosing a new main image, it's fine to keep existing sub images.
  };

  const removeMainImage = () => {
    // Clear both preview and the existing url marker so submit knows it's removed
    setMainImageFile(null);
    setMainImagePreview(null);
    setExistingMainImageUrl(null);
  };

  const handleSubImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (f.size > MAX_IMAGE_SIZE) {
      alert("File too large! Maximum size is 2MB.");
      return;
    }
    setNewSubImageFiles((p) => [...p, f]);
    setNewSubImagePreviews((p) => [...p, URL.createObjectURL(f)]);
  };

  // Remove an EXISTING sub image by index (from existingSubImages)
  const removeExistingSubImage = (idx: number) => {
    setExistingSubImages((p) => p.filter((_, i) => i !== idx));
  };

  // Remove a NEWLY ADDED sub image by index (from newSubImageFiles/previews)
  const removeNewSubImage = (idx: number) => {
    setNewSubImageFiles((p) => p.filter((_, i) => i !== idx));
    setNewSubImagePreviews((p) => p.filter((_, i) => i !== idx));
  };

  // year list
  const currentYear = useMemo(() => new Date().getFullYear(), []);
  const yearOptions = useMemo(
    () => Array.from({ length: 40 }, (_, i) => currentYear - i),
    [currentYear]
  );

  // ------------------------------- Submit -----------------------------------
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      // --- IMAGE UPLOAD LOGIC ---
      // Start from current state (which already reflects user removals)
      let mainImageUrl = existingMainImageUrl || "";
      let subImageUrls: string[] = [...existingSubImages];

      // Upload new main if chosen
      if (mainImageFile) {
        mainImageUrl = await uploadToCloudinary(mainImageFile);
      } else if (!mainImagePreview && isEdit) {
        // User explicitly removed the main image
        mainImageUrl = "";
      }

      // Upload new sub images
      const uploadedNewSubUrls: string[] = [];
      for (const file of newSubImageFiles) {
        const url = await uploadToCloudinary(file);
        uploadedNewSubUrls.push(url);
      }

      // Combine & dedupe
      const combinedSub = [...subImageUrls, ...uploadedNewSubUrls];
      const seen = new Set<string>();
      const dedupedSub = combinedSub.filter((u) => {
        if (!u) return false;
        if (seen.has(u)) return false;
        seen.add(u);
        return true;
      });

      // Back-compat images array: main (if any) first, then subs
      const imagesArray = [mainImageUrl, ...dedupedSub].filter(Boolean);

      // --- BUILD PAYLOAD ---
      const parsedOptions = optionsInput
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      const payload = {
        ...formData,
        year: formData.year ? Number(formData.year) : null,
        price: formData.price ? Number(formData.price) : null,
        averageprice: formData.averageprice ? Number(formData.averageprice) : null,

        // Image fields
        mainImage: mainImageUrl,
        subImages: dedupedSub,
        images:
          imagesArray.length > 0
            ? imagesArray
            : isEdit
            ? [] // after removals, if empty, send empty array
            : [],

        overview: { ...overview },
        fuelEconomy: { ...fuelEconomy },
        measurements: { ...measurements },
        safety: [...safety],
        options: parsedOptions,
        history: {
          accidentCount: history.accidentCount ? Number(history.accidentCount) : 0,
          ownerCount: history.ownerCount ? Number(history.ownerCount) : 0,
          hasCleanTitle: history.hasCleanTitle === "true",
        },
        safetyRatings: {
          overall: safetyRatings.overall ? Number(safetyRatings.overall) : 0,
          side: safetyRatings.side ? Number(safetyRatings.side) : 0,
          frontal: safetyRatings.frontal ? Number(safetyRatings.frontal) : 0,
          rollover: safetyRatings.rollover ? Number(safetyRatings.rollover) : 0,
        },
        isFavorited: isEdit ? initialListing?.isFavorited ?? false : false,
        dealerRating: isEdit ? initialListing?.dealerRating ?? 5 : 5,
        dealerReviewCount: isEdit ? initialListing?.dealerReviewCount ?? 0 : 0,
      };

      if (isEdit && initialListing?.id) {
        await updateListing(String(initialListing.id), payload);
        alert("Listing updated!");
      } else {
        await submitListing(payload);
        alert("Listing submitted!");
      }
      await onSaved();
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

  // ------------------------------- UI (shared) -------------------------------
  return (
    <div
      className={`${
        compact ? "rounded-xl border border-slate-200" : "rounded-2xl border border-slate-200"
      } overflow-hidden bg-white`}
    >
      {!hideHeader && (
        <div className="bg-[#7800B0] px-8 py-6">
          <div className="flex items-center gap-3">
            <Car className="w-6 h-6 text-white" />
            <h2 className="text-2xl font-bold text-white">
              {isEdit ? "Edit Listing" : "Create New Listing"}
            </h2>
          </div>
          <p className="text-purple-100 mt-2">
            {isEdit
              ? "Update the details of your vehicle listing"
              : "Fill in the details below to create your vehicle listing"}
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className={`${compact ? "p-6 space-y-6" : "p-8 space-y-8"}`}>
        {/* Images */}
        <div className="bg-slate-50 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <Camera className="w-5 h-5 text-[#7800B0]" />
            <h3 className="text-lg font-semibold text-slate-900">Vehicle Images</h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Main image */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-slate-700">Main Image *</label>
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
                      <h4 className="font-semibold text-slate-900 mb-1">Upload Main Image</h4>
                      <p className="text-sm text-slate-500 mb-4">JPG, PNG, WebP up to 2MB</p>
                    </div>
                    <label className="inline-block">
                      <span className="bg-[#7800B0] hover:bg-purple-700 text-white font-medium py-2 px-6 rounded-lg cursor-pointer transition-colors duration-200">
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
            <div className="space-y-3">
              <label className="text-sm font-medium text-slate-700">Additional Images</label>
              <div className="grid grid-cols-3 gap-3">
                {/* Existing sub images (removable) */}
                {existingSubImages.map((img, idx) => (
                  <div
                    key={`existing-${idx}`}
                    className="relative aspect-square rounded-lg overflow-hidden border-2 border-slate-200"
                  >
                    <Image src={img || "/placeholder.svg"} alt={`Existing ${idx + 1}`} fill className="object-cover" />
                    <button
                      type="button"
                      onClick={() => removeExistingSubImage(idx)}
                      className="absolute top-1 right-1 bg-red-500 hover:bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs transition-colors"
                      title="Remove existing image"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}

                {/* Newly added previews (removable) */}
                {newSubImagePreviews.map((img, idx) => (
                  <div
                    key={`new-${idx}`}
                    className="relative aspect-square rounded-lg overflow-hidden border-2 border-slate-200"
                  >
                    <Image src={img || "/placeholder.svg"} alt={`New ${idx + 1}`} fill className="object-cover" />
                    <button
                      type="button"
                      onClick={() => removeNewSubImage(idx)}
                      className="absolute top-1 right-1 bg-red-500 hover:bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs transition-colors"
                      title="Remove new image"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}

                {/* Add button */}
                <label className="aspect-square border-2 border-dashed border-slate-300 rounded-lg flex items-center justify-center cursor-pointer hover:border-purple-400 hover:bg-purple-50 transition-colors">
                  <Plus className="w-6 h-6 text-slate-400" />
                  <input type="file" accept="image/*" onChange={handleSubImageChange} className="hidden" />
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Basic Info */}
        <div className="bg-slate-50 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <FileText className="w-5 h-5 text-[#7800B0]" />
            <h3 className="text-lg font-semibold text-slate-900">Basic Information</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Year */}
            <div className="space-y-2">
              <label htmlFor="year" className="text-sm font-medium text-slate-700">
                Year *
              </label>
              <select
                id="year"
                name="year"
                value={formData.year}
                onChange={handleInputChange}
                className="w-full border border-slate-300 text-black rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="">Select Year</option>
                {yearOptions.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>

            {/* Other fields (except condition & year) */}
            {Object.entries(formData)
              .filter(([k]) => k !== "year" && k !== "condition")
              .map(([key, val]) => {
                const label = key
                  .replace(/([A-Z])/g, " $1")
                  .replace(/^./, (s) => s.toUpperCase());
                return (
                  <div key={key} className="space-y-2">
                    <label htmlFor={key} className="text-sm font-medium text-black">
                      {label}
                    </label>
                    <input
                      id={key}
                      type="text"
                      name={key}
                      value={val}
                      onChange={handleInputChange}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-none text-slate-700"
                    />
                  </div>
                );
              })}
          </div>

          {/* Condition */}
          <div className="mt-6 pt-6 border-t border-slate-200">
            <label className="text-sm font-medium text-slate-700 mb-3 block">Condition</label>
            <div className="flex gap-6">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="condition"
                  value="New"
                  checked={overview.condition === "New"}
                  onChange={(e) => handleOverviewChange(e)}
                  className="w-4 h-4 text-purple-600 focus:ring-purple-500"
                />
                <span className="text-sm font-medium text-slate-700">New</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="condition"
                  value="Used"
                  checked={overview.condition === "Used"}
                  onChange={(e) => handleOverviewChange(e)}
                  className="w-4 h-4 text-purple-600 focus:ring-purple-500"
                />
                <span className="text-sm font-medium text-slate-700">Used</span>
              </label>
            </div>
          </div>
        </div>

        {/* Overview */}
        <div className="bg-slate-50 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <Settings className="w-5 h-5 text-[#7800B0]" />
            <h3 className="text-lg font-semibold text-slate-900">Vehicle Overview</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-2">
              <label htmlFor="trim" className="text-sm font-medium text-slate-700">
                Trim
              </label>
              <input
                type="text"
                name="trim"
                value={overview.trim}
                onChange={handleOverviewChange}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent text-black"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="vin" className="text-sm font-medium text-slate-700">
                VIN
              </label>
              <input
                type="text"
                name="vin"
                value={overview.vin}
                onChange={handleOverviewChange}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent text-black"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="stockNumber" className="text-sm font-medium text-slate-700">
                Stock #
              </label>
              <input
                type="text"
                name="stockNumber"
                value={overview.stockNumber}
                onChange={handleOverviewChange}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent text-black"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Body Type</label>
              <select
                value={overview.bodyType}
                onChange={(e) => setOverview((p) => ({ ...p, bodyType: e.target.value }))}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent text-black"
              >
                <option value="">Select Body Type</option>
                {[
                  "SUVs / Crossover",
                  "Sedans",
                  "Pickup Trucks",
                  "Coupes",
                  "Hatchbacks",
                  "Convertibles",
                  "Wagons",
                  "Minivans",
                ].map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Fuel Economy */}
        <div className="bg-slate-50 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <Gauge className="w-5 h-5 text-[#7800B0]" />
            <h3 className="text-lg font-semibold text-slate-900">Fuel Economy</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              ["tankSize", "Tank Size", fuelEconomy.tankSize, handleFuelEconomyChange],
              ["city", "City MPG", fuelEconomy.city, handleFuelEconomyChange],
              ["highway", "Highway MPG", fuelEconomy.highway, handleFuelEconomyChange],
              ["combined", "Combined MPG", fuelEconomy.combined, handleFuelEconomyChange],
            ].map(([name, label, value, handler]) => (
              <div className="space-y-2" key={String(name)}>
                <label className="text-sm font-medium text-slate-700">{label}</label>
                <input
                  type="text"
                  name={String(name)}
                  value={String(value)}
                  onChange={handler as any}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent text-black"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Measurements */}
        <div className="bg-slate-50 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <Scale3d className="w-5 h-5 text-[#7800B0]" />
            <h3 className="text-lg font-semibold text-slate-900">Vehicle Measurements</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              ["doors", "Doors", measurements.doors, handleMeasurementsChange],
              ["frontLegroom", "Front Legroom", measurements.frontLegroom, handleMeasurementsChange],
              ["backLegroom", "Back Legroom", measurements.backLegroom, handleMeasurementsChange],
              ["cargoVolume", "Cargo Volume", measurements.cargoVolume, handleMeasurementsChange],
            ].map(([name, label, value, handler]) => (
              <div className="space-y-2" key={String(name)}>
                <label className="text-sm font-medium text-slate-700">{label}</label>
                <input
                  type="text"
                  name={String(name)}
                  value={String(value)}
                  onChange={handler as any}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent text-black"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Safety Features */}
        <div className="bg-slate-50 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <Shield className="w-5 h-5 text-[#7800B0]" />
            <h3 className="text-lg font-semibold text-slate-900">Safety Features</h3>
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
                <span className="text-sm font-medium text-slate-700">{item}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Options */}
        <div className="bg-slate-50 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <RectangleEllipsis className="w-5 h-5 text-[#7800B0]" />
            <h3 className="text-lg font-semibold text-slate-900">Additional Options</h3>
          </div>
          <div className="space-y-2">
            <label htmlFor="options" className="text-sm font-medium text-slate-700">
              Options (comma-separated)
            </label>
            <input
              type="text"
              id="options"
              value={optionsInput}
              onChange={(e) => setOptionsInput(e.target.value)}
              placeholder="e.g. Bluetooth, Backup Camera, Leather Seats"
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent text-black"
            />
          </div>
        </div>

        {/* History */}
        <div className="bg-slate-50 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <History className="w-5 h-5 text-[#7800B0]" />
            <h3 className="text-lg font-semibold text-slate-900">Vehicle History</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Accident Count</label>
              <input
                type="text"
                name="accidentCount"
                value={history.accidentCount}
                onChange={handleHistoryChange}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent text-black"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Previous Owners</label>
              <input
                type="text"
                name="ownerCount"
                value={history.ownerCount}
                onChange={handleHistoryChange}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Title Status</label>
              <select
                name="hasCleanTitle"
                value={history.hasCleanTitle}
                onChange={handleHistoryChange}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="true">Clean Title</option>
                <option value="false">Not Clean Title</option>
              </select>
            </div>
          </div>
        </div>

        {/* Safety Ratings */}
        <div className="bg-slate-50 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <Star className="w-5 h-5 text-[#7800B0]" />
            <h3 className="text-lg font-semibold text-slate-900">Safety Ratings</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              ["overall", "Overall Rating", safetyRatings.overall, handleSafetyRatingsChange],
              ["side", "Side Impact", safetyRatings.side, handleSafetyRatingsChange],
              ["frontal", "Frontal Crash", safetyRatings.frontal, handleSafetyRatingsChange],
              ["rollover", "Rollover", safetyRatings.rollover, handleSafetyRatingsChange],
            ].map(([name, label, value, handler]) => (
              <div className="space-y-2" key={String(name)}>
                <label className="text-sm font-medium text-slate-700">{label}</label>
                <input
                  type="text"
                  name={String(name)}
                  value={String(value)}
                  onChange={handler as any}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent text-black"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-4 pt-6 border-t border-slate-200">
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-3 border border-slate-300 text-slate-700 font-medium rounded-xl hover:bg-slate-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-[#7800B0] hover:bg-transparent border-2 border-[#7800B0] hover:text-[#7800B0] disabled:from-slate-400 disabled:to-slate-500 text-white font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all disabled:cursor-not-allowed duration-300"
          >
            {isSubmitting
              ? isEdit
                ? "Updating Listing..."
                : "Creating Listing..."
              : isEdit
              ? "Update Listing"
              : "Create Listing"}
          </button>
        </div>
      </form>
    </div>
  );
}

/* ============================================================================
   Listing Table with inline accordion that renders the SAME ListingForm
   ========================================================================== */
function DealerListingTable({
  listings,
  loadingListings,
  onDelete,
  onReload,
}: {
  listings: any[];
  loadingListings: boolean;
  onDelete: (id: string) => void;
  onReload: () => Promise<void>;
}) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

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
        <h3 className="text-lg font-semibold text-slate-900 mb-2">No listings yet</h3>
        <p className="text-slate-500">Create your first vehicle listing to get started.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-slate-200">
            <th className="text-left py-3 px-4 font-semibold text-slate-900">Vehicle</th>
            <th className="text-left py-3 px-4 font-semibold text-slate-900">Price</th>
            <th className="text-left py-3 px-4 font-semibold text-slate-900">Mileage</th>
            <th className="text-left py-3 px-4 font-semibold text-slate-900">Condition</th>
            <th className="text-right py-3 px-4 font-semibold text-slate-900">Actions</th>
          </tr>
        </thead>
        <tbody>
          {listings.map((listing) => {
            const id = String(listing.id);
            const isOpen = expandedId === id;

            // Use mainImage if exists, else fall back to images[0], else placeholder
            const mainImageToShow =
              listing.mainImage ||
              (Array.isArray(listing.images) && listing.images.length > 0
                ? listing.images[0]
                : "/placeholder.svg?height=48&width=64&query=car");

            return (
              <FragmentRow key={id}>
                <tr className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-16 h-12 rounded-lg overflow-hidden bg-slate-100">
                        <Image
                          src={mainImageToShow}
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
                        onClick={() => setExpandedId((cur) => (cur === id ? null : id))}
                        className="p-2 text-slate-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                        title="Edit inline"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onDelete(id)}
                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>

                {isOpen && (
                  <tr className="border-b border-slate-200">
                    <td colSpan={5} className="bg-slate-50">
                      <div className="p-4">
                        <ListingForm
                          mode="edit"
                          initialListing={listing}
                          onCancel={() => setExpandedId(null)}
                          onSaved={async () => {
                            await onReload();
                            setExpandedId(null);
                          }}
                          hideHeader
                          compact
                        />
                      </div>
                    </td>
                  </tr>
                )}
              </FragmentRow>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

// Helper component to satisfy React's "unique key" when rendering sibling rows
function FragmentRow({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

/* ============================================================================
   Page
   ========================================================================== */
export default function ListingManagement() {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [listings, setListings] = useState<any[]>([]);
  const [loadingListings, setLoadingListings] = useState(true);

  const loadListings = async () => {
    setLoadingListings(true);
    try {
      const res = await fetchMyListings();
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

  useEffect(() => {
    loadListings();
  }, []);

  const handleDeleteListing = async (listingId: string) => {
    try {
      await deleteListing(String(listingId));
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Vehicle Listings</h1>
            <p className="text-slate-600">Manage your inventory and create new listings</p>
          </div>
          <button
            onClick={() => {
              setShowCreateForm(true);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="bg-[#7800B0] text-white border-2 border-[#7800B0] font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 hover:bg-transparent hover:text-[#7800B0]"
          >
            <Plus className="w-5 h-5" />
            Add New Listing
          </button>
        </div>

        {/* CREATE form */}
        {showCreateForm && (
          <ListingForm
            mode="create"
            onCancel={() => setShowCreateForm(false)}
            onSaved={async () => {
              await loadListings();
              setShowCreateForm(false);
            }}
          />
        )}

        {/* Listings block */}
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-200">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Your Listings</h2>
            <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input
                  placeholder="Search listings..."
                  className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-xl bg-slate-50 focus:bg-white focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                />
              </div>
              <button className="flex items-center gap-2 px-4 py-3 border border-slate-300 rounded-xl hover:bg-slate-50 transition-colors">
                <span className="text-sm font-medium text-slate-700">Sort by</span>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </button>
            </div>
          </div>

          <div className="p-6">
            <DealerListingTable
              listings={listings}
              loadingListings={loadingListings}
              onDelete={handleDeleteListing}
              onReload={loadListings}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

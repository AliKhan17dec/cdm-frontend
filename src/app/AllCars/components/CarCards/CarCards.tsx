"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useMemo } from "react";
import { HeartIcon } from "@heroicons/react/24/outline";
import { fetchAllListings } from "@/lib/api";
import type { CarListing } from "../../../Data/CarData";
import LeadForm from "./LeadForm";

type Props = {
  mileageMax: number | null; // null = Any
  yearRange: { min: number | null; max: number | null }; // null bounds = Any
  transmissions: string[]; // e.g. ["Automatic"]
  makes: string[];
  doors: number[]; // e.g. [2,4]
  deals: string[]; // e.g. ["Great Deal","Good Deal"]
  photosOnly: boolean; // NEW: hide vehicles without photos when true
  daysOnMarket?: [number, number]; // NEW: [minDays, maxDays] (maxDays==1000 means 1000+)
  gasMpg?: [number, number];
  nhtsaRatings?: string[];
  exteriorColors?: string[];
  interiorColors?: string[];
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

// Parse mileage like "45,000 mi" or "45000" into a number
function mileageToNumber(value: unknown): number | null {
  if (typeof value === "number") return value;
  if (typeof value === "string") {
    const digits = value.replace(/[^\d]/g, "");
    if (!digits) return null;
    return Number(digits);
  }
  return null;
}

// Normalize transmission text for matching
function normalizeTransmission(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const v = value.toLowerCase().trim();
  if (v.startsWith("auto")) return "automatic";
  if (v.startsWith("manu")) return "manual";
  return v;
}

function normalizeMake(value: unknown): string | null {
  if (typeof value !== "string") return null;
  return value.trim().toLowerCase();
}

// Normalize a user/prop color key to a canonical key
function normalizeColorKey(value: unknown): string | null {
  if (typeof value !== "string") return null;
  return value.trim().toLowerCase().replace(/\s+|-/g, "");
}

// Map a raw listing color string to a canonical key
function colorLabelToKey(value: string): string | null {
  const v = value.toLowerCase();
  if (v.includes("black") || v === "blk") return "black";
  if (v.includes("white") || v.includes("off white") || v.includes("offwhite")) return "white";
  if (v.includes("silver")) return "silver";
  if (v.includes("gray") || v.includes("grey")) return "gray";
  if (v.includes("blue")) return "blue";
  if (v.includes("brown")) return "brown";
  if (v.includes("gold")) return "gold";
  if (v.includes("green")) return "green";
  if (v.includes("orange")) return "orange";
  if (v.includes("pink")) return "pink";
  if (v.includes("purple")) return "purple";
  if (v.includes("red")) return "red";
  if (v.includes("teal") || v.includes("aqua") || v.includes("turquoise")) return "teal";
  if (v.includes("yellow")) return "yellow";
  if (v.includes("unknown") || v.includes("n/a") || v.includes("na")) return "unknown";
  return null;
}

// Try to read exterior color from different fields in a listing
function getListingExteriorColor(c: any): string | null {
  const candidates: unknown[] = [
    c?.exteriorColor,
    c?.exteriorcolour,
    c?.color,
    c?.colour,
    c?.exterior?.color,
    c?.paint,
    c?.paintColor,
    c?.bodyColor,
    c?.details?.exteriorColor,
    c?.title,
    c?.subtitle,
    c?.description
  ];

  for (const raw of candidates) {
    if (!raw) continue;
    if (typeof raw === "string") {
      const key = colorLabelToKey(raw) || normalizeColorKey(raw);
      if (key) return key;
    }
  }
  return null; // treat as unknown if nothing found
}

// Try to read interior color from different fields in a listing
function getListingInteriorColor(c: any): string | null {
  const candidates: unknown[] = [
    c?.interiorColor,
    c?.interiorcolour,
    c?.interior?.color,
    c?.upholstery,
    c?.seatColor,
    c?.cabinColor,
    c?.details?.interiorColor,
    c?.interior,      // sometimes raw string
    c?.description,   // last resort
    c?.title,
    c?.subtitle,
  ];

  for (const raw of candidates) {
    if (!raw) continue;
    if (typeof raw === "string") {
      const key = colorLabelToKey(raw) || normalizeColorKey(raw);
      if (key) return key;
    }
  }
  return null; // treat as unknown if nothing found
}



// NEW helper: safely parse numbers from strings like "30 MPG" or "30 (combined)"
function parseNumeric(value: unknown): number | null {
  if (typeof value === "number" && !Number.isNaN(value)) return value;
  if (typeof value === "string") {
    const match = value.match(/[\d.]+/);
    if (!match) return null;
    const n = Number(match[0]);
    return Number.isNaN(n) ? null : n;
  }
  return null;
}


function daysSince(dateValue: unknown): number | null {
  if (!dateValue) return null;
  const d = new Date(String(dateValue));
  if (isNaN(d.getTime())) return null;
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  return Math.floor(diffMs / (1000 * 60 * 60 * 24));
}


/** ----- DOORS HELPERS (checks measurements.doors, etc.) ----- **/
function wordToNumber(s: string): number | null {
  const v = s.toLowerCase();
  if (v.includes("two")) return 2;
  if (v.includes("four")) return 4;
  return null;
}

function extractDoors(value: unknown): number | null {
  if (typeof value === "number") return value;
  if (typeof value === "string") {
    const numMatch = value.match(/\d+/);
    if (numMatch) return Number(numMatch[0]);
    const wordNum = wordToNumber(value);
    if (wordNum != null) return wordNum;
    return null;
  }
  return null;
}

function getListingDoors(c: any): number | null {
  const candidates = [
    c?.doors,
    c?.door,
    c?.numberOfDoors,
    c?.numDoors,
    c?.doorsCount,
    c?.doorCount,
    c?.measurements?.doors, // string like "4" in your data
    c?.features,
    c?.title,
    c?.subtitle,
    c?.description,
  ];
  for (const v of candidates) {
    const n = extractDoors(v);
    if (n != null) return n;
  }
  return null;
}
function getAverageSafetyRating(c: any): number | null {
  const ratings = c?.safetyRatings;
  if (!ratings) return null;
  const values = [ratings.side, ratings.frontal, ratings.overall, ratings.rollover]
    .map((n) => Number(n))
    .filter((n) => !isNaN(n));
  if (values.length !== 4) return null; // require all 4
  const avg = values.reduce((a, b) => a + b, 0) / 4;
  return Math.round(avg); // round to nearest whole number
}


export default function CarCardGrid({
  mileageMax,
  yearRange,
  transmissions,
  makes,
  doors,
  deals,
  photosOnly,
  daysOnMarket,
  gasMpg,
  nhtsaRatings,
  exteriorColors,
  interiorColors,
}: Props) {
  const [carListings, setCarListings] = useState<CarListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [cardsPerRow, setCardsPerRow] = useState(3);
  const [showPopup, setShowPopup] = useState(false);
  const [selectedListingId, setSelectedListingId] = useState<string>("");
  const [selectedDealerId, setSelectedDealerId] = useState<string>("");

  // Fetch live listings
  useEffect(() => {
    async function loadCars() {
      try {
        setLoading(true);
        const cars = await fetchAllListings();
        setCarListings(cars);
      } catch (err: any) {
        setError(err?.message || "Failed to load car listings.");
      } finally {
        setLoading(false);
      }
    }
    loadCars();
  }, []);

  // Responsive columns
  useEffect(() => {
    const updateLayout = () => {
      const width = window.innerWidth;
      if (width >= 2700) setCardsPerRow(7);
      else if (width >= 2300) setCardsPerRow(6);
      else if (width >= 2100) setCardsPerRow(5);
      else if (width >= 1900) setCardsPerRow(4);
      else if (width >= 1280) setCardsPerRow(3);
      else if (width >= 1024) setCardsPerRow(2);
      else setCardsPerRow(1);
    };
    updateLayout();
    window.addEventListener("resize", updateLayout);
    return () => window.removeEventListener("resize", updateLayout);
  }, []);

  const CARDS_PER_PAGE = cardsPerRow * 4;

  // Apply mileage + year + transmission + make + doors + deals + photos filters
  const filteredListings = useMemo(() => {
    const selectedTrans = new Set(
      (transmissions ?? []).map((t) => normalizeTransmission(t) || t.toLowerCase())
    );
    const selectedMakes = new Set((makes ?? []).map((m) => normalizeMake(m) || ""));
    const selectedDoors = new Set(doors ?? []);
    const selectedDeals = new Set(deals ?? []); // exact labels: "Great Deal", etc.
    const selectedColors = new Set((exteriorColors ?? []).map((k) => normalizeColorKey(k) || ""));
    const selectedInterior = new Set((interiorColors ?? []).map((k) => normalizeColorKey(k) || ""));


    return carListings.filter((c) => {
      // mileage
      if (mileageMax != null) {
        const m = mileageToNumber((c as any).mileage);
        if (m == null || m > mileageMax) return false;
      }

      // year (only if a bound is set)
      const hasYearFilter = yearRange?.min != null || yearRange?.max != null;
      if (hasYearFilter) {
        const yearNum = Number((c as any).year);
        if (Number.isNaN(yearNum)) return false;
        if (yearRange?.min != null && yearNum < yearRange.min) return false;
        if (yearRange?.max != null && yearNum > yearRange.max) return false;
      }

      // transmission
      if (selectedTrans.size > 0) {
        const carTrans = normalizeTransmission((c as any).transmission);
        if (!carTrans) return false;
        const ok = Array.from(selectedTrans).some((sel) => carTrans.startsWith(sel));
        if (!ok) return false;
      }

      // make
      if (selectedMakes.size > 0) {
        const carMake = normalizeMake((c as any).make);
        if (!carMake || !selectedMakes.has(carMake)) return false;
      }

      // doors
      if (selectedDoors.size > 0) {
        const doorNum = getListingDoors(c);
        if (doorNum == null || !selectedDoors.has(doorNum)) return false;
      }

      // deal rating
      if (selectedDeals.size > 0) {
        const dealLabel = (c as any).deal; // strings like "Good Deal"
        if (!dealLabel || !selectedDeals.has(dealLabel)) return false;
      }

// exterior color (NEW)
if (selectedColors.size > 0) {
  const carColorKey = getListingExteriorColor(c) || "unknown";
  if (!selectedColors.has(carColorKey)) return false;
}

// interior color (NEW)
if (selectedInterior.size > 0) {
  const carInteriorKey = getListingInteriorColor(c) || "unknown";
  if (!selectedInterior.has(carInteriorKey)) return false;
}

      // photos (NEW)
      if (photosOnly) {
        const imgs = (c as any).images as string[] | undefined;
        if (!imgs || imgs.length === 0) return false;
        // also guard against empty strings
        const hasRealImage = imgs.some((u) => typeof u === "string" && u.trim().length > 0);
        if (!hasRealImage) return false;
      }
            // days on market (NEW)
      if (Array.isArray(daysOnMarket)) {
        const created = (c as any).createdAt;
        const d = daysSince(created);
        if (d != null) {
          const [minDays, maxDays] = daysOnMarket;
          if (d < minDays) return false;
          if (maxDays < 1000 && d > maxDays) return false; // 1000 means 1000+
        }
      }

            // gas mileage (NEW) — check combined MPG if available
      if (Array.isArray(gasMpg)) {
        const combinedRaw = (c as any)?.fuelEconomy?.combined ?? (c as any)?.mpg;
        const mpgVal = parseNumeric(combinedRaw);
        if (mpgVal != null) {
          const [minMpg, maxMpg] = gasMpg;
          if (mpgVal < minMpg || mpgVal > maxMpg) return false;
        }
      }

            // NHTSA safety rating (NEW)
      if (Array.isArray(nhtsaRatings) && nhtsaRatings.length > 0) {
        const avg = getAverageSafetyRating(c);

        if (nhtsaRatings.includes("No rating")) {
          if (avg == null) return true; // show cars with no rating
        }

        if (avg != null) {
          if (nhtsaRatings.includes("5 stars") && avg === 5) return true;
          if (nhtsaRatings.includes("4+ stars") && avg >= 4) return true;
          if (nhtsaRatings.includes("3+ stars") && avg >= 3) return true;
        }

        // if none matched, hide listing
        return false;
      }




      return true;
    });
  }, [carListings, mileageMax, yearRange, transmissions, makes, doors, deals, photosOnly, daysOnMarket, gasMpg, nhtsaRatings, exteriorColors, interiorColors]);

  const totalPages = Math.ceil(filteredListings.length / CARDS_PER_PAGE);

  const paginatedCars = filteredListings.slice(
    (currentPage - 1) * CARDS_PER_PAGE,
    currentPage * CARDS_PER_PAGE
  );

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [mileageMax, yearRange, transmissions, makes, doors, deals, photosOnly, daysOnMarket, gasMpg, nhtsaRatings, exteriorColors, interiorColors]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages || 1);
    }
  }, [currentPage, totalPages]);

  // Pagination model
  const getPagination = () => {
    const pages: (number | string)[] = [];
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || Math.abs(i - currentPage) <= 1) {
        pages.push(i);
      } else if (
        (i === currentPage - 2 && currentPage > 3) ||
        (i === currentPage + 2 && currentPage < totalPages - 2)
      ) {
        pages.push("...");
      }
    }
    return pages.filter((item, index, arr) =>
      item === "..." ? arr[index - 1] !== "..." : true
    );
  };

  // States
  if (loading) return <div className="p-6 text-center">Loading cars...</div>;
  if (error) return <div className="p-6 text-red-500">{error}</div>;
  if (!filteredListings.length)
    return <div className="p-6 text-gray-500">No listings match the current filters.</div>;

  return (
    <div className="w-full flex flex-col items-center">
      {/* Card Grid */}
      <div
        className="grid 
        grid-cols-1 
        sm:grid-cols-2
        md:grid-cols-1
        lg:grid-cols-2 
        xl:grid-cols-3 
        [@media(min-width:1900px)]:grid-cols-4 
        [@media(min-width:2100px)]:grid-cols-5 
        [@media(min-width:2300px)]:grid-cols-6 
        [@media(min-width:2700px)]:grid-cols-7 
        gap-6
        place-items-center
        w-full"
      >
        {paginatedCars.map((car) => (
          <Link
            href={`/AllCars/${car.id}`}
            key={car.id}
            className="block group"
            prefetch={false}
          >
            <div className="w-[280px] h-[500px] 2xl:w-[300px] 2xl:h-[510px] bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden group-hover:shadow-lg transition-shadow flex flex-col">
              <div className="relative mt-4 px-2">
                <Image
                  src={car.images?.[0] || "/placeholder.svg"}
                  alt={`${car.year} ${car.make} ${car.model}`}
                  width={400}
                  height={150}
                  className="w-full h-[150px] object-cover rounded-lg"
                  priority
                />
                <button className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-sm hover:bg-gray-50">
                  <HeartIcon className="h-5 w-5 text-gray-400" />
                </button>
              </div>
              <div className="p-4 flex flex-col flex-grow">
                <p className="text-xs text-black mb-2">{car.sponsored}</p>
                <h3 className="font-bold text-gray-900 mb-2 text-base">
                  {car.year} {car.make} {car.model}
                </h3>
                <div className="mb-3">
                  <div className="flex flex-col gap-0.5">
                    <div className="flex justify-between items-baseline">
                      <span className="text-[15px] text-black font-medium leading-tight">
                        {car.mileage} mi
                      </span>
                      <span className="text-[24px] font-bold text-[#7800B0] leading-tight">
                        ${car.price}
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
                    <Image
                      src={dealIconMap[car.deal ?? ""] || "/icons/default-deal.svg"}
                      alt={car.deal || "Deal icon"}
                      width={18}
                      height={18}
                    />
                    <span className="text-sm font-semibold text-black">
                      {car.deal}
                    </span>
                  </div>
                </div>
                <p className="text-[15px] text-gray-600 mb-4">{(car as any).features}</p>
                <div className="flex gap-6 mb-3 flex-col xs:flex-row">
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      setSelectedListingId(car.id);
                      setSelectedDealerId((car as any).dealerId);
                      setShowPopup(true);
                    }}
                    className="flex-1 bg-[#7800B0] text-white py-2 px-4 rounded-full text-sm font-medium hover:bg-white hover:text-[#7800B0] border-2 border-[#7800B0] transition-colors"
                  >
                    Request info
                  </button>
                </div>
              </div>
              <div className="bg-[#EFE3F5] px-5 py-2 flex items-center justify-between rounded-b-2xl">
                <span className="text-[15px] text-black">{(car as any).location}</span>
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

      {/* Popup Form */}
      {showPopup && (
        <LeadForm
          listingId={selectedListingId}
          dealerId={selectedDealerId}
          onClose={() => setShowPopup(false)}
        />
      )}

      {/* Pagination */}
      <div className="flex gap-2 mt-10">
        {getPagination().map((page, i) =>
          page === "..." ? (
            <span
              key={`ellipsis-${i}`}
              className="px-3 py-2 text-[#7800B0] font-medium text-sm"
            >
              ...
            </span>
          ) : (
            <button
              key={page}
              onClick={() => setCurrentPage(Number(page))}
              className={`border border-[#7800B0] text-[#7800B0] font-medium text-sm rounded-md px-4 py-2 transition-colors ${
                currentPage === page
                  ? "bg-[#7800B0] text-white"
                  : "hover:bg-[#7800B0]/10"
              }`}
            >
              {String(page).padStart(2, "0")}
            </button>
          )
        )}
      </div>
    </div>
  );
}

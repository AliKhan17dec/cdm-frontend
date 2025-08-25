// src/app/dealer-profile/components/DealerLisitings.tsx
"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useMemo } from "react";
import { HeartIcon } from "@heroicons/react/24/outline";
import { fetchAllListings /* or add fetchDealerListings */ } from "@/lib/api";
import type { CarListing } from "../../../Data/CarData";

const dealIconMap: Record<string, string> = {
  "Great Deal": "/icons/Great Deal.svg",
  "Good Deal": "/icons/Good Deal.svg",
  "Fair Deal": "/icons/Fair Deal.svg",
  "High Priced": "/icons/High Priced.svg",
  Overpriced: "/icons/Overpriced.svg",
  Uncertain: "/icons/Uncertain.svg",
  "No Rating": "/icons/No Rating.svg",
};

type Props = { dealerId?: string };

export default function DealerListings({ dealerId }: Props) {
  const [allListings, setAllListings] = useState<CarListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [cardsPerRow, setCardsPerRow] = useState(3);

  // Fetch live listings from backend API (all, then filter by dealer)
  useEffect(() => {
    async function loadCars() {
      try {
        setLoading(true);
        setError(null);

        // OPTION A (no backend change): get all and filter
        const cars = await fetchAllListings();

        // Robust dealerId extraction (supports several shapes)
        const filtered =
          dealerId
            ? cars.filter((c: any) => {
                const id =
                  c.dealerId ??
                  c.dealer_id ??
                  c.dealerID ??
                  c.dealer?.id ??
                  c.dealer?.dealerId ??
                  c.dealer?.dealer_id;
                return String(id) === String(dealerId);
              })
            : cars;

        setAllListings(filtered);
        setCurrentPage(1); // reset page when dealer changes
      } catch (err: any) {
        setError(err?.message || "Failed to load car listings.");
      } finally {
        setLoading(false);
      }
    }
    loadCars();
  }, [dealerId]);

  // Dynamically determine cards per row based on screen width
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

  // Memoized pagination on the already-filtered data
  const totalPages = useMemo(
    () => Math.ceil(allListings.length / CARDS_PER_PAGE) || 1,
    [allListings.length, CARDS_PER_PAGE]
  );

  const paginatedCars = useMemo(
    () =>
      allListings.slice(
        (currentPage - 1) * CARDS_PER_PAGE,
        currentPage * CARDS_PER_PAGE
      ),
    [allListings, currentPage, CARDS_PER_PAGE]
  );

  // Generate compact pagination with ellipsis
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

  // Loading and error states
  if (loading) return <div className="p-6 text-center">Loading cars...</div>;
  if (error) return <div className="p-6 text-red-500">{error}</div>;
  if (!allListings.length)
    return (
      <div className="p-6 text-gray-500">
        {dealerId ? "No listings found for this dealer." : "No listings found."}
      </div>
    );

  return (
    <div className="w-full max-w-7xl mx-auto flex flex-col items-center my-14">
      {/* Card Grid */}
      <div
        className="grid 
        grid-cols-1 
        sm:grid-cols-1
        md:grid-cols-2
        lg:grid-cols-3 
        xl:grid-cols-4 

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
                  src={(car as any).images?.[0] || "/placeholder.svg"}
                  alt={`${(car as any).year} ${(car as any).make} ${(car as any).model}`}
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
                <p className="text-xs text-black mb-2">{(car as any).sponsored}</p>
                <h3 className="font-bold text-gray-900 mb-2 text-base">
                  {(car as any).year} {(car as any).make} {(car as any).model}
                </h3>
                <div className="mb-3">
                  <div className="flex flex-col gap-0.5">
                    <div className="flex justify-between items-baseline">
                      <span className="text-[18px] text-black font-medium leading-tight">
                        {(car as any).mileage}
                      </span>
                      <span className="text-[24px] font-bold text-[#7800B0] leading-tight">
                        ${(car as any).price}
                      </span>
                    </div>
                    <div className="flex justify-between items-baseline mt-1">
                      <span className="text-[15px] text-black font-normal">
                        {(car as any).engine}
                      </span>
                      <span className="text-[15px] text-black font-normal leading-tight">
                        Est. {(car as any).originalPrice}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex justify-end mb-3">
                  <div className="flex items-center gap-1">
                    <Image
                      src={
                        dealIconMap[(car as any).deal ?? ""] ||
                        "/icons/default-deal.svg"
                      }
                      alt={(car as any).deal || "Deal icon"}
                      width={18}
                      height={18}
                    />
                    <span className="text-sm font-semibold text-black">
                      {(car as any).deal}
                    </span>
                  </div>
                </div>
                <p className="text-[15px] text-gray-600 mb-4">{(car as any).features}</p>
                <div className="flex gap-6 mb-3 flex-col xs:flex-row">
                  <button className="flex-1 bg-[#7800B0] text-white py-2 px-4 rounded-full text-sm font-medium hover:bg-white hover:text-[#7800B0] border-2 border-[#7800B0] transition-colors">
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

      {/* Pagination */}
      {totalPages > 1 && (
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
      )}
    </div>
  );
}

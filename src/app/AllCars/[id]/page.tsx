"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useParams, notFound } from "next/navigation";
import { ChevronUp, ChevronDown } from "lucide-react";
import { MdOutlineCall } from "react-icons/md";
import { BsChatLeftText } from "react-icons/bs";
import { IoStar as StarIcon } from "react-icons/io5";
import { AiOutlineExclamationCircle } from "react-icons/ai";
import { IoChevronBackOutline } from "react-icons/io5";

import { fetchListingById } from "@/lib/api"; // << IMPORT API FUNCTION

import NotifyMe from "@/app/AllCars/components/CarCardDetail/NotifyMe";
import CarDetailsSection from "@/app/AllCars/components/CarCardDetail/Features";

export default function CarDetails() {
  const params = useParams();
  const id = params?.id as string;

  const [car, setCar] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [activeImage, setActiveImage] = useState(0);
  const [thumbnailPage, setThumbnailPage] = useState(0);
  const [thumbnailsPerPage, setThumbnailsPerPage] = useState(5);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      setThumbnailsPerPage(width < 640 ? 4 : 5);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetchListingById(id)
      .then((data) => {
        setCar(data);
        setError(null);
      })
      .catch((err) => {
        setError("Listing not found");
        setCar(null);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div>Loading...</div>
      </div>
    );
  }

  if (error || !car) {
    notFound();
  }

  // Thumbnails logic
  const images = car.images || [];
  const startIndex = thumbnailPage * thumbnailsPerPage;
  const visibleThumbnails = images.slice(startIndex, startIndex + thumbnailsPerPage);

  return (
    <div>
      <main className="min-h-screen bg-white flex flex-col items-center justify-start py-6 px-2 overflow-x-hidden max-md:px-2 max-lg:px-10">
        <div className="w-full max-w-[1300px] mb-2">
          <Link
            href="/AllCars"
            className="flex items-center text-[14px] text-[#7800B0] font-bold hover:underline"
          >
            <IoChevronBackOutline size={15} className="" />
            All Results
          </Link>
        </div>

        <div className="w-full max-w-[1300px] flex flex-col lg:flex-row gap-6 md:gap-8 items-start justify-between">
          {/* Thumbnails + Main Image wrapper */}
          <div className="flex flex-col-reverse md:flex-row items-center gap-4 md:gap-6 w-full md:w-auto">
            {/* Thumbnail Column */}
            <div className="flex sm:flex-row md:flex-col items-center justify-center gap-2">
              <button
                className="p-1 w-8 h-8 flex items-center justify-center"
                disabled={thumbnailPage === 0}
                onClick={() => setThumbnailPage((prev) => Math.max(prev - 1, 0))}
              >
                <ChevronUp className="w-8 h-8 text-[#7800B0]" />
              </button>

              <div className="flex sm:flex-row md:flex-col gap-2 overflow-x-auto">
                {visibleThumbnails.map((img: string, i: number) => {
                  const actualIndex = startIndex + i;
                  return (
                    <button
                      key={img + actualIndex}
                      className={`rounded-lg overflow-hidden border-2 w-[60px] h-[44px] sm:w-[64px] sm:h-[48px] md:w-[96px] md:h-[64px] flex items-center justify-center ${
                        actualIndex === activeImage
                          ? "border-[#7800B0]"
                          : "border-gray-200"
                      }`}
                      onClick={() => setActiveImage(actualIndex)}
                      style={{ background: "#f5f5f5" }}
                    >
                      <Image
                        src={img}
                        alt={`car ${actualIndex + 1}`}
                        width={96}
                        height={72}
                        className="object-cover w-full h-full"
                      />
                    </button>
                  );
                })}
              </div>

              <button
                className="p-1 w-8 h-8 flex items-center justify-center"
                disabled={(thumbnailPage + 1) * thumbnailsPerPage >= images.length}
                onClick={() => setThumbnailPage((prev) => prev + 1)}
              >
                <ChevronDown className="w-8 h-8 text-[#7800B0]" />
              </button>
            </div>

            {/* Main Image */}
            <div className="rounded-xl overflow-hidden w-full h-[300px] sm:h-[400px] md:w-[580px] md:h-[435px] relative">
              <Image
                src={images[activeImage]}
                alt="Main car"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 100vw, 580px"
                priority
              />
            </div>
          </div>

          {/* Car Info */}
          <div className="flex-1 min-w-[340px] w-full">
            <div className="mb-4 max-sm:mt-3 max-md:mt-5">
              <div className="text-[24px] sm:text-[28px] md:text-[34px] font-semibold text-black mb-1">
                {car.year} {car.make} {car.model}
              </div>
              <div className="text-[14px] sm:text-[15px] text-black mb-4">
                {car.location}
              </div>

              <div className="flex flex-row items-start justify-between gap-6 lg:gap-32">
                <div className="flex flex-col">
                  <span className="text-[#7800B0] text-[24px] sm:text-[28px] font-bold">
                    ${car.price}
                  </span>
                  {car.dealerRating !== undefined && (
                    <>
                      <div className="flex items-center gap-1 mt-2">
                        <span className="text-[14px] font-bold text-black/90">
                          Dealer Rating
                        </span>
                        <span className="text-[#7800B0] text-sm font-semibold underline cursor-pointer">
                          ({car.dealerReviewCount || 0} reviews)
                        </span>
                      </div>
                      <div className="flex items-center gap-[2px] mt-1">
                        {[...Array(5)].map((_, i) => (
                          <StarIcon
                            key={i}
                            className="w-[25px] h-[25px]"
                            fill={
                              i < (car.dealerRating || 0)
                                ? "#FFB200"
                                : "#D2D2D2"
                            }
                            stroke="#ffc700"
                          />
                        ))}
                        <span className="ml-2 text-black font-semibold text-[15px]">
                          {car.dealerRating?.toFixed(1)}
                        </span>
                      </div>
                    </>
                  )}
                </div>

                <div className="flex flex-col items-start justify-center 2xl:pr-25 mt-2 sm:mt-0">
                  {car.deal && (
                    <div className="flex items-center gap-1 mb-2">
                      <Image
                        src={`/icons/${car.deal}.svg`}
                        alt={car.deal}
                        width={18}
                        height={18}
                        className="object-contain"
                      />
                      <span className="text-sm font-semibold text-black">
                        {car.deal}
                      </span>
                    </div>
                  )}
                  {car.dealAmountBelowMarket && (
                    <span className="text-black text-xs font-semibold items-center gap-2 flex">
                      ${car.dealAmountBelowMarket}{" "}below market
                      <AiOutlineExclamationCircle size={18} />
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-6 bg-[#EFE3F5] rounded-2xl p-2 px-5 shadow-md max-lg:mt-10">
              <div className="font-bold text-center text-[25px] mb-3 text-black">
                Request Information
              </div>
              <button className="w-full bg-[#7800B0] hover:bg-transparent hover:text-[#7800B0] border-2 border-[#7800B0] transition text-white py-2 rounded-full font-semibold text-[16px] mb-3">
                Check Availability
              </button>
              <button className="w-full border-2 border-[#7800B0] text-[#7800B0] hover:bg-[#7800B0] hover:text-white transition py-2 rounded-full font-semibold text-[16px] mb-3">
                See finance & trade-in options
              </button>
              <div className="flex flex-row items-center justify-center gap-12 mt-2 text-[15px] text-black text-center">
                <a href="tel:+15168714408" className="flex items-center gap-2">
                  <MdOutlineCall className="text-black w-6 h-6" />
                  Call (516) 871-4408
                </a>
                <button className="flex items-center gap-2 text-black">
                  <BsChatLeftText className="text-black w-5 h-5" />
                  Chat
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-[1300px] w-full flex flex-col md:flex-row md:items-center md:justify-between gap-3 mt-10 border-t pt-6">
          <div className="text-black font-semibold text-[15px] lg:text-[19px]">
            Pre-qualify for financing with no impact to your credit score.
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Image
              src="/AllCars/financingcompanies/Capital_One-Logo.wine 1.png"
              alt="Capital One"
              width={150}
              height={36}
            />
            <Image
              src="/AllCars/financingcompanies/Chase_Bank-Logo.wine 1.png"
              alt="Chase"
              width={150}
              height={36}
            />
            <Image
              src="/AllCars/financingcompanies/attachment_14385044 1.png"
              alt="Global Lending"
              width={150}
              height={36}
            />
            <Image
              src="/AllCars/financingcompanies/Westlake_Logo_Standard 1.png"
              alt="Westlake Financial"
              width={150}
              height={36}
            />
          </div>
        </div>
      </main>
      {/* Pass the full car object, not a static index */}
      <CarDetailsSection car={car} />
      <NotifyMe />
    </div>
  );
}

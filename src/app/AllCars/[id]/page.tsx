import Image from "next/image";
import {
  Star as StarIcon,
  ChevronDown as ChevronDownIcon,
  Info as InfoIcon,
  ChevronLeft as ChevronLeftIcon,
} from "lucide-react";
import Link from "next/link";
import { carListings } from "@/app/Data/CarData";

// Next.js 15+ expects params as a Promise!
type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function Page({ params }: PageProps) {
  // Await the params to get the route param(s)
  const { id } = await params;

  // Use id as before
  const car = carListings.find((c) => c.id === Number(id));
  if (!car)
    return <div className="p-10 text-2xl">Car not found</div>;

  return (
    <main className="max-w-6xl mx-auto p-4">
      {/* Back Link */}
      <div className="mb-4">
        <Link href="/AllCars" className="text-[#7800B0] font-semibold flex items-center">
          <ChevronLeftIcon className="h-4 w-4" />
          <span>All Results</span>
        </Link>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Image Gallery */}
        <div className="relative lg:w-3/5">
          <div className="flex">
            {/* Thumbnails (desktop only) */}
            <div className="hidden lg:flex flex-col gap-2 mr-2">
              {(car.images ?? []).slice(1).map((image, index) => (
                <div key={image + index} className="w-24 h-24 border border-gray-200 rounded overflow-hidden">
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`${car.year} ${car.make} ${car.model} view ${index + 1}`}
                    width={96}
                    height={96}
                    className="object-cover w-full h-full"
                  />
                </div>
              ))}
              <button
                className="flex items-center justify-center w-24 h-8 bg-white border border-gray-200 rounded"
                aria-label="Show more images"
              >
                <ChevronDownIcon className="h-4 w-4" />
              </button>
            </div>

            {/* Main Image */}
            <div className="flex-1 relative">
              <div className="relative h-[300px] lg:h-[400px] w-full">
                <Image
                  src={car.images?.[0] || "/placeholder.svg"}
                  alt={`${car.year} ${car.make} ${car.model}`}
                  fill
                  className="object-cover rounded-lg"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  priority
                />
              </div>

              {/* Mobile Navigation Controls */}
              <div className="lg:hidden absolute top-1/2 left-0 right-0 flex justify-between px-2 transform -translate-y-1/2">
                <button className="bg-white rounded-full p-1 shadow" aria-label="Previous image">
                  <ChevronLeftIcon className="h-5 w-5" />
                </button>
                <button className="bg-white rounded-full p-1 shadow" aria-label="Next image">
                  <ChevronLeftIcon className="h-5 w-5 transform rotate-180" />
                </button>
              </div>

              {/* Mobile Thumbnails Indicator */}
              <div className="lg:hidden absolute bottom-4 left-0 right-0 flex justify-center gap-1">
                {(car.images ?? []).map((_, index) => (
                  <div
                    key={index}
                    className={`h-2 w-2 rounded-full ${index === 0 ? "bg-white" : "bg-white/50"}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Car Details */}
        <div className="lg:w-2/5">
          <div className="mb-6">
            <h1 className="text-2xl text-black font-bold">
              {car.year} {car.make} {car.model}
            </h1>
            <p className="text-gray-600">{car.location}</p>

            <div className="mt-4">
              <div className="flex items-baseline">
                <span className="text-2xl font-bold text-[#7800B0]">{car.price}</span>
                <div className="ml-auto flex items-center">
                  <span className="inline-flex items-center bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                    <span className="bg-green-500 rounded-full h-2 w-2 mr-1"></span>
                    {car.deal}
                  </span>
                  <InfoIcon className="h-4 w-4 ml-1 text-gray-400" />
                </div>
              </div>
              {car.dealAmountBelowMarket && (
                <p className="text-sm text-gray-600">{car.dealAmountBelowMarket}</p>
              )}
            </div>

            <div className="mt-4">
              <div className="flex items-center">
                <p className="text-sm text-black">
                  Dealer Rating ({car.dealerReviewCount ?? 0} reviews)
                </p>
              </div>
              <div className="flex items-center mt-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <StarIcon
                    key={star}
                    className={`h-5 w-5 ${star <= (car.dealerRating ?? 0) ? "text-yellow-400" : "text-gray-300"}`}
                    fill={star <= (car.dealerRating ?? 0) ? "currentColor" : "none"}
                  />
                ))}
                <span className="ml-2">{typeof car.dealerRating === "number" ? car.dealerRating.toFixed(1) : "N/A"}</span>
              </div>
            </div>
          </div>

          {/* Request Information */}
          <div className="bg-[#EFE3F5] p-4 rounded-xl">
            <h2 className="text-center text-lg font-bold mb-4 text-black">Request Information</h2>

            <button className="w-full bg-[#7800B0] text-white py-3 rounded-full font-medium">
              Check Availability
            </button>

            <button className="w-full border border-[#7800B0] py-3 rounded-full mt-2 font-medium text-[#7800B0]">
              See finance & trade-in options
            </button>
          </div>
        </div>
      </div>

      {/* Financing Section */}
      <div className="mt-8 border-t pt-6">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <p className="text-gray-700">
            Pre-qualify for financing with no impact to your credit score.
          </p>
          {/* <div className="flex flex-wrap gap-4">
            <Image src="/finance/capitalone.png" alt="Capital One" width={120} height={40} />
            <Image src="/finance/chase.png" alt="Chase" width={120} height={40} />
            <Image src="/finance/global-lending.png" alt="Global Lending" width={120} height={40} />
            <Image src="/finance/westlake.png" alt="Westlake Financial" width={120} height={40} />
          </div> */}
        </div>
      </div>
    </main>
  );
}


import Link from "next/link";
import { Image as LucideImage } from "lucide-react"; // Using lucide-react for the gallery icon
export default function CarArchiveHero() {
  return (
    <>
      <section className="bg-[#f6ebfb] max-h-[320px] pb-8 pt-6 px-0 flex flex-col items-center w-full mb-200 md:mb-45">
      {/* Back to Cars */}
      <div className="w-full max-w-7xl px-6 flex items-center mb-4">
        <Link href="/cars" className="flex items-center text-[#7800B0] text-sm font-medium hover:underline">
          <span className="mr-1">&lt;</span>
          Back to cars
        </Link>
      </div>
      {/* Title */}
      <div className="w-full max-w-7xl px-6 flex flex-col items-center">
        <h1 className="text-5xl sm:text-6xl font-bold text-black mb-6 text-center">
          2025 Volkswagen Jetta
        </h1>
        <h2 className="text-4xl sm:text-6xl font-semibold text-black text-center">
          Reviews, Pricing & Specs
        </h2>
      </div>
      {/* Stats Cards */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-4 gap-4 w-full max-w-7xl px-6">
        {/* MSRP */}
        <div className="bg-white rounded-2xl shadow-sm flex flex-col justify-center items-center py-8 px-6 min-h-[170px]">
          <span className="text-[#7800B0] font-bold text-3xl text-center">
            $22,495 To<br />$29,000
          </span>
          <span className="text-gray-600 mt-3 text-base text-center">
            Original MSRP
          </span>
        </div>
        {/* Expert Review */}
        <div className="bg-white rounded-2xl shadow-sm flex flex-col justify-center items-center py-8 px-6 min-h-[170px]">
          <span className="text-[#7800B0] font-bold text-3xl">7.3</span>
          <span className="text-[#7800B0] font-semibold text-xl mt-1">Of 10</span>
          <span className="text-gray-600 mt-3 text-base">expert review</span>
        </div>
        {/* User Rating */}
        <div className="bg-white rounded-2xl shadow-sm flex flex-col justify-center items-center py-8 px-6 min-h-[170px]">
          <span className="text-[#7800B0] font-bold text-3xl">---</span>
          <span className="text-gray-600 mt-3 text-base">
            avg user rating(0 reviews)
          </span>
        </div>
        {/* Gallery */}
        <div className="bg-white rounded-2xl shadow-sm flex flex-col justify-center items-center py-8 px-6 min-h-[170px]">
          <LucideImage size={36} className="text-[#7800B0] mb-2" />
          <span className="text-gray-600 text-base">Gallery</span>
          <span className="text-[#7800B0] text-sm mt-1">(1 photo)</span>
        </div>
      </div>
    </section>
    </>
  );
}
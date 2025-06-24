'use client';

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import Link from "next/link"; // Import Link from Next.js

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [buyOpen, setBuyOpen] = useState(false);
  const [sellOpen, setSellOpen] = useState(false);
  const [researchOpen, setResearchOpen] = useState(false);

  const buyRef = useRef<HTMLLIElement | null>(null);
  const sellRef = useRef<HTMLLIElement | null>(null);
  const researchRef = useRef<HTMLLIElement | null>(null);

  // Unified outside click handler
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;

      if (buyRef.current && !buyRef.current.contains(target)) {
        setBuyOpen(false);
      }
      if (sellRef.current && !sellRef.current.contains(target)) {
        setSellOpen(false);
      }
      if (researchRef.current && !researchRef.current.contains(target)) {
        setResearchOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="w-full border-b border-gray-200 bg-[#EFE3F5] z-30 relative">
      <div className="container max-w-[1612px] mx-auto px-4 py-4 flex justify-center items-center lg:gap-10 relative z-30">

        <div className="flex-shrink-0 mr-6 z-30">
  <Link href="/">
    <Image
      src="/logo/cdn-logo.svg"
      alt="Company Logo"
      width={160}
      height={40}
      priority
      className="cursor-pointer"
    />
  </Link>
</div>


        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center justify-center lg:gap-10">
          <ul className="flex items-center gap-6 text-[#282828] text-[16px] font-normal font-helvetica-now">

            {/* Buy Dropdown */}
            <li className="relative cursor-pointer z-30" ref={buyRef}>
              <Link href="#" onClick={() => setBuyOpen(prev => !prev)} className="hover:text-[#7800B0] transition">
                Buy
              </Link>
              {buyOpen && (
                <ul className="absolute left-0 top-full mt-2 w-56 bg-white border border-gray-300 shadow-lg rounded-xl z-50">
                  <li className="px-4 py-2 hover:bg-[#EFE3F5] cursor-pointer"><Link href="/NewCar">New Cars</Link></li>
                  <li className="px-4 py-2 hover:bg-[#EFE3F5] cursor-pointer"><Link href="/UsedCar">Used Cars</Link></li>
                  <li className="px-4 py-2 hover:bg-[#EFE3F5] cursor-pointer"><Link href="/Certified">Certified Cars</Link></li>
                  <li className="px-4 py-2 hover:bg-[#EFE3F5] cursor-pointer"><Link href="#">Start your purchase online</Link></li>
                  <li className="px-4 py-2 hover:bg-[#EFE3F5] cursor-pointer"><Link href="/DealershipNearMe">Dealership near me</Link></li>
                </ul>
              )}
            </li>

            {/* Sell Dropdown */}
            <li className="relative cursor-pointer z-30" ref={sellRef}>
              <Link href="#" onClick={() => setSellOpen(prev => !prev)} className="hover:text-[#7800B0] transition">
                Sell
              </Link>
              {sellOpen && (
                <ul className="absolute left-0 top-full mt-2 w-56 bg-white border border-gray-300 shadow-lg rounded-xl z-50">
                  <li className="px-4 py-2 hover:bg-[#EFE3F5] cursor-pointer"><Link href="#">Sell my car</Link></li>
                  <li className="px-4 py-2 hover:bg-[#EFE3F5] cursor-pointer"><Link href="#">Car values</Link></li>
                  <li className="px-4 py-2 hover:bg-[#EFE3F5] cursor-pointer"><Link href="#">Sell my Car FAQS</Link></li>
                  <li className="px-4 py-2 hover:bg-[#EFE3F5] cursor-pointer"><Link href="#">Dealership Signup</Link></li>
                  <li className="px-4 py-2 hover:bg-[#EFE3F5] cursor-pointer"><Link href="#">Reviews</Link></li>
                </ul>
              )}
            </li>

            <li className="cursor-pointer hover:text-[#7800B0] transition"><Link href="/Finance">Finance</Link></li>
            <li className="cursor-pointer hover:text-[#7800B0] transition"><Link href="#">Vehicle Description</Link></li>
            <li className="cursor-pointer hover:text-[#7800B0] transition"><Link href="#">PNL Deals</Link></li>
            <li className="cursor-pointer hover:text-[#7800B0] transition"><Link href="#">Demo Vehicles</Link></li>

            {/* Research Dropdown */}
            <li className="relative cursor-pointer z-30" ref={researchRef}>
              <Link href="#" onClick={() => setResearchOpen(prev => !prev)} className="hover:text-[#7800B0] transition">
                Research
              </Link>
              {researchOpen && (
                <ul className="absolute left-0 top-full mt-2 w-56 bg-white border border-gray-300 shadow-lg rounded-xl z-50">
                  <li className="px-4 py-2 hover:bg-[#EFE3F5] cursor-pointer"><Link href="/TestDriveReviews">Test drive reviews</Link></li>
                  <li className="px-4 py-2 hover:bg-[#EFE3F5] cursor-pointer"><Link href="/TipsAndAdvice">Tips & advice</Link></li>
                  <li className="px-4 py-2 hover:bg-[#EFE3F5] cursor-pointer"><Link href="#">General questions</Link></li>
                  <li className="px-4 py-2 hover:bg-[#EFE3F5] cursor-pointer"><Link href="/ElectricCar">Electric Cars</Link></li>
                  <li className="px-4 py-2 hover:bg-[#EFE3F5] cursor-pointer"><Link href="/CompareCar">Compare Cars</Link></li>
                </ul>
              )}
            </li>
          </ul>

          {/* Icons */}
          <div className="flex items-center gap-4 ml-6">
            <div className="w-8 h-8 relative cursor-pointer">
              <Image src="/icons/Bell.svg" alt="Notifications" fill className="object-contain" />
            </div>
            <div className="w-8 h-8 relative cursor-pointer">
              <Image src="/icons/Heart.svg" alt="Favorites" fill className="object-contain" />
            </div>
          </div>

          {/* Auth Button */}
          <button className="ml-6 flex items-center px-6 py-2 rounded-full border border-[#7800B0] bg-[#7800B0] text-white text-[16px] font-medium hover:bg-white hover:border-[#7800B0] hover:text-[#7800B0] transition-colors duration-300">
            Sign In / Register
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="absolute right-4 lg:hidden z-30 text-[#7800B0]">
          <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="lg:hidden px-4 pb-4 bg-[#EFE3F5] border-t border-gray-200 z-30 relative">
          <ul className="flex flex-col gap-4 mt-4 text-[#282828] text-[16px] font-normal font-helvetica-now">
            <li>
              <details>
                <summary className="hover:text-[#7800B0] cursor-pointer">Buy</summary>
                <ul className="ml-4 mt-2">
                  <li className="py-1 hover:text-[#7800B0] cursor-pointer"><Link href="/NewCar">New Cars</Link></li>
                  <li className="py-1 hover:text-[#7800B0] cursor-pointer"><Link href="/UsedCar">Used Cars</Link></li>
                  <li className="py-1 hover:text-[#7800B0] cursor-pointer"><Link href="/Certified">Certified Cars</Link></li>
                  <li className="py-1 hover:text-[#7800B0] cursor-pointer"><Link href="#">Start your purchase online</Link></li>
                  <li className="py-1 hover:text-[#7800B0] cursor-pointer"><Link href="/DealershipNearMe">Dealership near me</Link></li>
                </ul>
              </details>
            </li>

            <li>
              <details>
                <summary className="hover:text-[#7800B0] cursor-pointer">Sell</summary>
                <ul className="ml-4 mt-2">
                  <li className="py-1 hover:text-[#7800B0] cursor-pointer"><Link href="#">Sell my car</Link></li>
                  <li className="py-1 hover:text-[#7800B0] cursor-pointer"><Link href="#">Car values</Link></li>
                  <li className="py-1 hover:text-[#7800B0] cursor-pointer"><Link href="#">Sell my Car FAQS</Link></li>
                  <li className="py-1 hover:text-[#7800B0] cursor-pointer"><Link href="#">Dealership Signup</Link></li>
                  <li className="py-1 hover:text-[#7800B0] cursor-pointer"><Link href="#">Reviews</Link></li>
                </ul>
              </details>
            </li>

            <li className="cursor-pointer hover:text-[#7800B0] transition"><Link href="/Finance">Finance</Link></li>
            <li className="cursor-pointer hover:text-[#7800B0] transition"><Link href="#">Vehicle Description</Link></li>
            <li className="cursor-pointer hover:text-[#7800B0] transition"><Link href="#">PNL Deals</Link></li>
            <li className="cursor-pointer hover:text-[#7800B0] transition"><Link href="#">Demo Vehicles</Link></li>

            <li>
              <details>
                <summary className="hover:text-[#7800B0] cursor-pointer">Research</summary>
                <ul className="ml-4 mt-2">
                  <li className="py-1 hover:text-[#7800B0] cursor-pointer"><Link href="/TestDriveReviews">Test drive reviews</Link></li>
                  <li className="py-1 hover:text-[#7800B0] cursor-pointer"><Link href="/TipsAndAdvice">Tips & advice</Link></li>
                  <li className="py-1 hover:text-[#7800B0] cursor-pointer"><Link href="#">General questions</Link></li>
                  <li className="py-1 hover:text-[#7800B0] cursor-pointer"><Link href="/ElectricCar">Electric Cars</Link></li>
                  <li className="py-1 hover:text-[#7800B0] cursor-pointer"><Link href="/CompareCar">Compare Cars</Link></li>
                </ul>
              </details>
            </li>
          </ul>

          <div className="flex items-center gap-4 mt-4">
            <div className="w-8 h-8 relative cursor-pointer">
              <Image src="/icons/Bell.svg" alt="Notifications" fill className="object-contain" />
            </div>
            <div className="w-8 h-8 relative cursor-pointer">
              <Image src="/icons/Heart.svg" alt="Favorites" fill className="object-contain" />
            </div>
          </div>

          <button className="mt-4 w-full px-6 py-2 rounded-full border bg-[#7800B0] text-white text-[16px] font-medium hover:bg-white hover:border-[#7800B0] hover:text-[#7800B0] transition">
            Sign In / Register
          </button>
        </div>
      )}
    </header>
  );
}

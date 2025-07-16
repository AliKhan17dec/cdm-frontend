"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { RiArrowDropDownLine } from "react-icons/ri";

const navLinks = {
  buy: [
    { name: "Used Cars", href: "/UsedCar" },
    { name: "New Cars", href: "/NewCar" },
    { name: "Certified Cars", href: "/Certified" },
    { name: "Start your purchase online", href: "/StartYourOnlinePurchase" },
    { name: "Dealership near me", href: "/DealershipNearMe" },
  ],
  sell: [
    { name: "Sell my car", href: "#" },
    { name: "Car values", href: "UsedCarValue" },
    { name: "Sell my Car FAQS", href: "#" },
    { name: "Dealership Signup", href: "#" },
    { name: "Reviews", href: "#" },
  ],
  otherLinks: [
    { name: "Finance", href: "/Finance" },
    { name: "Vehicle Description", href: "/CarDealArchive" },
    { name: "PNL Deals", href: "/PNL" },
    { name: "Demo Vehicles", href: "/DemoCars" },
  ],
  research: [
    { name: "Test drive reviews", href: "/TestDriveReviews" },
    { name: "Tips & advice", href: "/TipsAndAdvice" },
    { name: "General questions", href: "/GeneralQuestions" },
    { name: "Electric Cars", href: "/ElectricCar" },
    { name: "Compare Cars", href: "/CompareCar" },
  ],
};

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const lastScrollYRef = useRef(0);

  // Handle scroll to show/hide header (ignores when mobile menu is open)
  useEffect(() => {
    const handleScroll = () => {
      if (menuOpen) return;
      
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollYRef.current) {
        setShowHeader(false);
      } else {
        setShowHeader(true);
      }
      
      lastScrollYRef.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`w-full border-b border-gray-200 bg-[#EFE3F5] z-30 sticky top-0 left-0 transition-all duration-300 ${
        showHeader || menuOpen ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="container max-w-[1500px] mx-auto px-4 py-4 flex justify-center items-center lg:gap-10 relative z-30">
        <div className="flex-shrink-0 mr-6 z-30">
          <Link href="/">
            <Image
              src="/logo/cdn-logo.png"
              alt="Company Logo"
              width={260}
              height={70}
              priority
              className="cursor-pointer w-[180px] h-[50px] lg:w-[180px] lg:h-[60px] 2xl:w-[260px] 2xl:h-[70px]"
            />
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center justify-center gap-0 2xl:gap-10">
          <ul className="flex items-center gap-6 text-[#282828] text-[12px] xl:text-[16px] font-normal font-helvetica-now">
            {/* Buy Dropdown */}
            <li className="relative group cursor-pointer z-30">
              <span className="hover:text-[#7800B0] transition">Buy</span>
              <ul className="absolute left-0 top-full mt-2 w-56 bg-white border border-gray-300 shadow-lg rounded-xl z-50 invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-200">
                {navLinks.buy.map((link, idx) => (
                  <li
                    key={idx}
                    className="px-4 py-2 hover:bg-[#EFE3F5] cursor-pointer"
                  >
                    <Link href={link.href}>{link.name}</Link>
                  </li>
                ))}
              </ul>
            </li>

            {/* Sell Dropdown */}
            <li className="relative group cursor-pointer z-30">
              <span className="hover:text-[#7800B0] transition">Sell</span>
              <ul className="absolute left-0 top-full mt-2 w-56 bg-white border border-gray-300 shadow-lg rounded-xl z-50 invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-200">
                {navLinks.sell.map((link, idx) => (
                  <li
                    key={idx}
                    className="px-4 py-2 hover:bg-[#EFE3F5] cursor-pointer"
                  >
                    <Link href={link.href}>{link.name}</Link>
                  </li>
                ))}
              </ul>
            </li>

            {/* Non-dropdown Links */}
            {navLinks.otherLinks.map((link, idx) => (
              <li
                key={idx}
                className="cursor-pointer hover:text-[#7800B0] transition"
              >
                <Link href={link.href}>{link.name}</Link>
              </li>
            ))}

            {/* Research Dropdown */}
            <li className="relative group cursor-pointer z-30">
              <span className="hover:text-[#7800B0] transition">Research</span>
              <ul className="absolute left-0 top-full mt-2 w-56 bg-white border border-gray-300 shadow-lg rounded-xl z-50 invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-200">
                {navLinks.research.map((link, idx) => (
                  <li
                    key={idx}
                    className="px-4 py-2 hover:bg-[#EFE3F5] cursor-pointer"
                  >
                    <Link href={link.href}>{link.name}</Link>
                  </li>
                ))}
              </ul>
            </li>
          </ul>

          {/* Icons */}
          <div className="flex items-center gap-4 ml-6">
            <div className="w-6 h-6 xl:w-8 xl:h-8 relative cursor-pointer transition-all duration-200 hover:scale-120">
              <Image
                src="/icons/Bell.svg"
                alt="Notifications"
                fill
                className="object-contain"
              />
            </div>
            <div className="w-6 h-6 xl:w-8 xl:h-8 relative cursor-pointer transition-all duration-200 hover:scale-120">
              <Image
                src="/icons/Heart.svg"
                alt="Favorites"
                fill
                className="object-contain"
              />
            </div>
          </div>

          {/* Auth Button */}
          <button className="ml-6 flex items-center px-2 xl:px-6 py-2 rounded-full border border-[#7800B0] bg-[#7800B0] text-white text-[12px] xl:text-[16px] font-medium hover:bg-[#EFE3F5] hover:border-[#7800B0] hover:text-[#7800B0] transition-colors duration-300">
            Sign In / Register
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="absolute right-4 lg:hidden z-30 text-[#7800B0]">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="lg:hidden px-4 pb-4 bg-[#EFE3F5] border-t border-gray-200 z-30 relative">
          <ul className="flex flex-col gap-4 mt-4 text-[#282828] text-[16px] font-normal font-helvetica-now">
            {["buy", "sell", "research"].map((section, idx) => (
              <li key={idx}>
                <details>
                  <summary className="hover:text-[#7800B0] cursor-pointer flex items-center justify-between">
                    <span>
                      {section.charAt(0).toUpperCase() + section.slice(1)}
                    </span>
                    <RiArrowDropDownLine className="ml-1 text-4xl" />
                  </summary>
                  <ul className="ml-4 mt-2">
                    {navLinks[section as keyof typeof navLinks].map((link, idx) => (
                      <li
                        key={idx}
                        className="py-1 hover:text-[#7800B0] cursor-pointer"
                      >
                        <Link href={link.href} onClick={closeMenu}>
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              </li>
            ))}
            {/* Non-dropdown Links */}
            {navLinks.otherLinks.map((link, idx) => (
              <li
                key={idx}
                className="cursor-pointer hover:text-[#7800B0] transition"
              >
                <Link href={link.href} onClick={closeMenu}>
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4 mt-4">
            <div className="w-8 h-8 relative cursor-pointer">
              <Image
                src="/icons/Bell.svg"
                alt="Notifications"
                fill
                className="object-contain"
              />
            </div>
            <div className="w-8 h-8 relative cursor-pointer">
              <Image
                src="/icons/Heart.svg"
                alt="Favorites"
                fill
                className="object-contain"
              />
            </div>
          </div>

          <button 
            className="mt-4 w-full px-6 py-2 rounded-full border bg-[#7800B0] text-white text-[16px] font-medium hover:bg-[#EFE3F5] hover:border-[#7800B0] hover:text-[#7800B0] transition"
            onClick={closeMenu}
          >
            Sign In / Register
          </button>
        </div>
      )}
    </header>
  );
}
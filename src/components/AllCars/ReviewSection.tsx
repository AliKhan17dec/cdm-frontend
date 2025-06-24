"use client"

import Image from "next/image";

import { useState } from "react"
import { useEffect, useRef } from "react"

export default function ReviewsSection() {
  // State for dropdown menus
  const [makeDropdownOpen, setMakeDropdownOpen] = useState(false)
  const [ratingDropdownOpen, setRatingDropdownOpen] = useState(false)
  const [selectedMake, setSelectedMake] = useState("All makes (48510)")
  const [selectedRating, setSelectedRating] = useState("5 stars (31720)")

  // Refs for handling clicks outside dropdowns
  const makeDropdownRef = useRef<HTMLDivElement>(null)
  const ratingDropdownRef = useRef<HTMLDivElement>(null)

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (makeDropdownRef.current && !makeDropdownRef.current.contains(event.target as Node)) {
        setMakeDropdownOpen(false)
      }
      if (ratingDropdownRef.current && !ratingDropdownRef.current.contains(event.target as Node)) {
        setRatingDropdownOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  const reviews = [
    {
      id: 1,
      name: "Mike A",
      avatar: "/AllCars/Ellipse 20.svg",
      rating: 5.0,
      vehicle: "2019 Maserati Levante",
      date: "Jan 12, 2025",
      content:
        "This is the most underrated vehicle in the market today. Shame on all the YouTube car reviewers. This vehicle is a sleeper. Not only is it beautiful to look at, it drives so smooth and has lots of...",
    },
    {
      id: 2,
      name: "Anonymous",
      avatar: "/AllCars/Ellipse 20.svg",
      rating: 5.0,
      vehicle: "2006 Jeep Liberty",
      date: "Jun 8, 2024",
      content: "The 2006 Jeep Liberty excels with its strong off-road performance and robust build quality.",
    },
    {
      id: 3,
      name: "Jill S",
      avatar: "/AllCars/Ellipse 20.svg",
      rating: 5.0,
      vehicle: "2021 Toyota XLE AWD",
      date: "May 30, 2024",
      content:
        "This is the best car I have ever owned, hands down. In addition to the wealth of features that make my long commute easier, the gas mileage cannot be beat. I fill up once a week. It is smooth...",
    },
    {
      id: 4,
      name: "Anonymous",
      avatar: "/AllCars/Ellipse 20.svg",
      rating: 5.0,
      vehicle: "2017 Nissan Rogue",
      date: "Nov 20, 2023",
      content: "Awesome. Rides smooth, great features and user friendly! Worthwhile investment.",
    },
  ]

  return (
    <div className="max-w-7xl mx-auto p-6 mt-20">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Reviews</h1>
        <div className="w-16 h-1 bg-[#7800B0]"></div>
      </div>

      {/* Rating Banner */}
      <div className="bg-[#EFE3F5] rounded-3xl p-6 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className=" p-3">
            <Image
              src="/AllCars/Star 16.svg" // or .png, .jpg
              alt="Star"
              width={70}
              height={70}
              style={{ display: 'inline-block' }} // optional, just for layout
            />
          </div>
          <div className="flex justify-between items-center gap-2 w-full">
  <h2 className="text-2xl font-bold text-gray-900">
    4.5 Overall Rating For SUV / Crossover
  </h2>
  <span className="text-gray-600">
    (48510 Reviews)
  </span>
</div>

        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
          {/* Make Filter Dropdown */}
          <div className="w-full md:w-[200px]" ref={makeDropdownRef}>
            <label className="block text-sm font-medium text-black mb-1">Filter by make</label>
            <div className="relative">
              <button
                type="button"
                className="w-full flex justify-between items-center px-4 py-2 rounded-full text-black bg-white text-sm"
                onClick={() => setMakeDropdownOpen(!makeDropdownOpen)}
              >
                <span>{selectedMake}</span>
                <svg
                  className="h-5 w-5 text-gray-400"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
              {makeDropdownOpen && (
                <div className="absolute z-10 mt-1 w-full bg-white shadow-lg rounded-md py-1">
                  {["All makes (48510)", "Toyota (12500)", "Honda (8700)", "Ford (6200)"].map((option) => (
                    <div
                      key={option}
                      className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                      onClick={() => {
                        setSelectedMake(option)
                        setMakeDropdownOpen(false)
                      }}
                    >
                      {option}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Rating Filter Dropdown */}
          <div className="w-full md:w-[200px]" ref={ratingDropdownRef}>
            <label className="block text-sm font-medium text-black mb-1">Filter by Rating</label>
            <div className="relative">
              <button
                type="button"
                className="w-full flex justify-between items-center px-4 py-2 text-black rounded-full bg-white text-sm"
                onClick={() => setRatingDropdownOpen(!ratingDropdownOpen)}
              >
                <span>{selectedRating}</span>
                <svg
                  className="h-5 w-5 text-gray-400"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
              {ratingDropdownOpen && (
                <div className="absolute z-10 mt-1 w-full bg-white shadow-lg rounded-md py-1">
                  {["5 stars (31720)", "4 stars (12450)", "3 stars (3200)", "2 stars (890)", "1 star (250)"].map(
                    (option) => (
                      <div
                        key={option}
                        className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                        onClick={() => {
                          setSelectedRating(option)
                          setRatingDropdownOpen(false)
                        }}
                      >
                        {option}
                      </div>
                    ),
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
  {reviews.map((review) => (
    <div key={review.id} className="bg-white rounded-2xl shadow border border-gray-100 p-6">
      {/* Header Row: Avatar, Info, Stars */}
      <div className="flex items-center justify-between">
        {/* Left: Avatar + Name + Details inline */}
        <div className="flex items-center gap-4 min-w-0">
          <img
            src={review.avatar || "/placeholder.svg"}
            alt={review.name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-gray-900 text-lg truncate">{review.name}</span>
            </div>
            
          </div>
        </div>
        {/* Right: Stars + Rating */}
        <div className="flex items-center gap-2 ml-2 flex-shrink-0">
          {[...Array(5)].map((_, i) => (
            <img
              key={i}
              src="/AllCars/Star 6.svg" // update this path to your star image
              alt="star"
              className="w-6 h-6"
            />
          ))}
          
          <span className="text-lg font-semibold text-gray-900">{review.rating.toFixed(1)}</span>
        </div>
      </div>
      {/* Review Content */}
      <span className="text-xs text-gray-500 block truncate mt-5">
              Reviewed a {review.vehicle} on {review.date}
            </span>
      <div className="mt-4 text-gray-700 text-base leading-relaxed">
        {review.content}
      </div>
      {/* Action Buttons */}
      <div className="flex gap-4 mt-5">
        <button className="p-2 rounded-md hover:bg-gray-100">
          <img src="/AllCars/mdi_like-outline.svg" alt="like" className="w-5 h-5" />
        </button>
        <button className="p-2 rounded-md hover:bg-gray-100">
          <img src="/AllCars/mdi_like-outline (1).svg" alt="dislike" className="w-5 h-5" />
        </button>
      </div>
    </div>
  ))}
</div>


    </div>
  )
}

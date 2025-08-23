"use client"

import { useState } from "react"
import { FaStar, FaMapMarkerAlt, FaEnvelope, FaPhone, FaHeart, FaCommentDots, FaShareAlt } from "react-icons/fa"

// Define the interface to expect the correct dynamic props from backend
interface ProfileSectionProps {
  name: string;
  profileImage: string;
  phone: string;
  email: string;
}

export default function ProfileSection({
  name,
  profileImage,
  phone,
  email,
}: ProfileSectionProps) {
  const [liked, setLiked] = useState(false)

  // Static data that is hardcoded
  const location = "Street 3, Arizona"
  const rating = 5.0
  const bio =
    "Creative designer passionate about user experience and modern aesthetics. Always exploring new design trends."

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <FaStar
        key={i}
        className={`w-4 h-4 ${i < Math.floor(rating) ? "text-amber-400 fill-amber-400" : "text-gray-300 fill-gray-300"}`}
      />
    ))
  }

  return (
    <div className="w-full mx-auto bg-[#EFE3F5]">
      <div className="max-w-7xl mx-auto overflow-hidden">
        {/* Header with gradient background */}
        <div className="h-24">
          <div className=""></div>
        </div>

        {/* Main content */}
        <div className="relative px-6 pb-6 -mt-12">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Avatar section */}
            <div className="flex-shrink-0 self-center md:self-start">
              <div className="relative group">
                <div className="w-34 h-34 rounded-full border-4 border-[#7800B0] shadow-lg overflow-hidden bg-[gray-100] transition-transform duration-300 group-hover:scale-105">
                  <img
                    src={profileImage || "/placeholder.svg"} // profileImage passed as prop
                    alt={`${name}'s profile picture`}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* User info section */}
            <div className="flex-1 space-y-4">
              {/* Name and actions */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{name}</h2> {/* name passed as prop */}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setLiked(!liked)}
                    className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all duration-200"
                  >
                    <FaHeart className={`w-4 h-4 ${liked ? "text-red-600 fill-red-600" : "text-gray-600"}`} />
                  </button>

                  <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all duration-200">
                    <FaCommentDots className="w-4 h-4 text-gray-600" />
                  </button>

                  <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all duration-200">
                    <FaShareAlt className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
              </div>

              {/* Bio */}
              <p className="text-gray-600 leading-relaxed">{bio}</p> {/* Static Bio */}

              {/* Contact info */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <FaMapMarkerAlt className="w-4 h-4 text-[#7800B0]" />
                  <span>{location}</span> {/* Static Location */}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <FaEnvelope className="w-4 h-4 text-[#7800B0]" />
                  <span>{email}</span> {/* email passed as prop */}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <FaPhone className="w-4 h-4 text-[#7800B0]" />
                  <span>{phone}</span> {/* phone passed as prop */}
                </div>
              </div>

              {/* Rating section */}
              <div className="flex items-center gap-3 pt-2">
                <div className="flex items-center gap-1">{renderStars(rating)}</div> {/* Static Rating */}
                <span className="text-sm font-medium text-gray-900">{rating.toFixed(1)}</span>
                <span className="px-2 py-1 text-xs font-medium bg-[#7800B0] text-white rounded-full">Verified</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

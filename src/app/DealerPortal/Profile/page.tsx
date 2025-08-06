"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FiEdit2 } from "react-icons/fi";
import { getDealerProfile } from "@/lib/api";

const Profile = () => {
  // Update state to include email
  const [dealerInfo, setDealerInfo] = useState({
    name: "",
    email: "",
    phone: "",
    logo: "/DealerPortal/8c3kdpse8aad2e1pak0pe7sib._SY600_.jpg",
  });

  // Edit state for each field
  const [isEditing, setIsEditing] = useState({
    name: false,
    email: false,
    phone: false,
    logo: false,
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const fetchDealer = async () => {
      const token = localStorage.getItem("dealerToken");
      if (!token) return;

      try {
        const profile = await getDealerProfile(token);
        setDealerInfo((prev) => ({
          ...prev,
          name: profile.name || "",
          email: profile.email || "",
          phone: profile.phone || "",
        }));
      } catch (error) {
        console.error("Failed to fetch dealer profile:", error);
      }
    };

    fetchDealer();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setDealerInfo((prev) => ({ ...prev, [name]: value }));
  };

  const toggleEdit = (field: "name" | "email" | "phone" | "logo") => {
    setIsEditing((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setDealerInfo((prev) => ({ ...prev, logo: imageUrl }));
    }
  };

  return (
    <div className="p-6 rounded-lg space-y-5 items-start gap-6 w-full max-w-3xl mb-10">
      {/* Profile Picture Label */}
      <div className="flex flex-col items-start mb-2">
        <span className="text-black font-semibold text-sm mb-2">Profile Picture</span>
        <div className="relative w-36 h-36 border border-gray-300 rounded-md overflow-hidden bg-white flex items-center justify-center">
          <Image
            src={dealerInfo.logo}
            alt="Dealership Logo"
            fill
            className="object-contain"
          />
          {/* Edit icon or Save button */}
          <div className="absolute bottom-1 right-1 text-sm text-gray-600 cursor-pointer bg-white rounded px-2 py-0.5 shadow-sm z-10">
            {isEditing.logo ? (
              <span onClick={() => toggleEdit("logo")}>Save</span>
            ) : (
              <FiEdit2
                onClick={() => {
                  toggleEdit("logo");
                  setTimeout(() => {
                    fileInputRef.current?.click();
                  }, 0);
                }}
              />
            )}
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleLogoChange}
            className="hidden"
          />
        </div>
      </div>

      {/* Name, Email & Phone Fields */}
      <div className="flex flex-col justify-start w-full max-w-sm gap-4">
        {/* Name Field */}
        <div className="relative flex flex-col gap-1">
          <label htmlFor="dealer-name" className="text-black font-semibold text-sm mb-1">
            Name
          </label>
          <input
            id="dealer-name"
            type="text"
            name="name"
            value={dealerInfo.name}
            onChange={handleInputChange}
            readOnly={!isEditing.name}
            className={`border border-gray-300 rounded-md p-2 px-4 text-sm w-full text-black pr-14 ${
              isEditing.name ? "bg-white" : "bg-gray-100 cursor-default"
            }`}
            placeholder="e.g. Al-Madina Motors"
          />
          <div className="absolute right-3 top-8 text-gray-600 text-sm cursor-pointer">
            {isEditing.name ? (
              <span onClick={() => toggleEdit("name")}>Save</span>
            ) : (
              <FiEdit2 onClick={() => toggleEdit("name")} />
            )}
          </div>
        </div>

        {/* Email Field */}
        <div className="relative flex flex-col gap-1">
          <label htmlFor="dealer-email" className="text-black font-semibold text-sm mb-1">
            Email
          </label>
          <input
            id="dealer-email"
            type="email"
            name="email"
            value={dealerInfo.email}
            onChange={handleInputChange}
            readOnly={!isEditing.email}
            className={`border border-gray-300 rounded-md p-2 px-4 text-sm w-full text-black pr-14 ${
              isEditing.email ? "bg-white" : "bg-gray-100 cursor-default"
            }`}
            placeholder="e.g. johndoe@email.com"
          />
          <div className="absolute right-3 top-8 text-gray-600 text-sm cursor-pointer">
            {isEditing.email ? (
              <span onClick={() => toggleEdit("email")}>Save</span>
            ) : (
              <FiEdit2 onClick={() => toggleEdit("email")} />
            )}
          </div>
        </div>

        {/* Phone Field */}
        <div className="relative flex flex-col gap-1">
          <label htmlFor="dealer-phone" className="text-black font-semibold text-sm mb-1">
            Phone Number
          </label>
          <input
            id="dealer-phone"
            type="tel"
            name="phone"
            value={dealerInfo.phone}
            onChange={handleInputChange}
            readOnly={!isEditing.phone}
            className={`border border-gray-300 rounded-md p-2 px-4 text-sm w-full text-black pr-14 ${
              isEditing.phone ? "bg-white" : "bg-gray-100 cursor-default"
            }`}
            placeholder="e.g. 0302190022983"
          />
          <div className="absolute right-3 top-8 text-gray-600 text-sm cursor-pointer">
            {isEditing.phone ? (
              <span onClick={() => toggleEdit("phone")}>Save</span>
            ) : (
              <FiEdit2 onClick={() => toggleEdit("phone")} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

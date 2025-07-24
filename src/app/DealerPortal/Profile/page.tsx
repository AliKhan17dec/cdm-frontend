"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FiEdit2 } from "react-icons/fi";
import { getDealerProfile } from "@/lib/api";

const Profile = () => {
  const [dealerInfo, setDealerInfo] = useState({
    name: "",
    address: "1234 Elm Street, Cityville, NY 10001",
    logo: "/DealerPortal/8c3kdpse8aad2e1pak0pe7sib._SY600_.jpg",
  });

  const [isEditing, setIsEditing] = useState({
    name: false,
    address: false,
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
          // address and logo stay default unless you want to load from backend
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

  const toggleEdit = (field: "name" | "address" | "logo") => {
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
      {/* Dealer Logo */}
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

      {/* Name & Address Fields */}
      <div className="flex flex-col justify-start w-full max-w-sm gap-4">
        {/* Name Field */}
        <div className="relative">
          <input
            type="text"
            name="name"
            value={dealerInfo.name}
            onChange={handleInputChange}
            readOnly={!isEditing.name}
            className={`border border-gray-300 rounded-md p-2 px-4 text-sm w-full text-black pr-14 ${
              isEditing.name ? "bg-white" : "bg-gray-100 cursor-default"
            }`}
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 text-sm cursor-pointer">
            {isEditing.name ? (
              <span onClick={() => toggleEdit("name")}>Save</span>
            ) : (
              <FiEdit2 onClick={() => toggleEdit("name")} />
            )}
          </div>
        </div>

        {/* Address Field */}
        <div className="relative">
          <input
            type="text"
            name="address"
            value={dealerInfo.address}
            onChange={handleInputChange}
            readOnly={!isEditing.address}
            className={`border border-gray-300 rounded-md p-2 px-4 text-sm w-full text-black pr-14 ${
              isEditing.address ? "bg-white" : "bg-gray-100 cursor-default"
            }`}
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 text-sm cursor-pointer">
            {isEditing.address ? (
              <span onClick={() => toggleEdit("address")}>Save</span>
            ) : (
              <FiEdit2 onClick={() => toggleEdit("address")} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

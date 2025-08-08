"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FiEdit2 } from "react-icons/fi";
import { useSession } from "next-auth/react";
import { getDealerProfile, updateDealerProfile } from "@/lib/api";
import { uploadToCloudinary } from "@/lib/cloudinary"; // <-- add this import

const Profile = () => {
  const { data: session } = useSession();
  const [dealerInfo, setDealerInfo] = useState({
    name: "",
    email: "",
    phone: "",
    profileImage: "",
  });

  const [isEditing, setIsEditing] = useState({
    name: false,
    email: false,
    phone: false,
    profileImage: false,
  });

  const [loadingField, setLoadingField] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync backend JWT from session (Google login) to localStorage
  useEffect(() => {
    if (session?.api_jwt) {
      localStorage.setItem("dealerToken", session.api_jwt);
    }
  }, [session]);

  // Fetch dealer profile after JWT is in localStorage (after session updates)
  useEffect(() => {
    const fetchDealer = async () => {
      const token = localStorage.getItem("dealerToken");
      if (!token) return;

      try {
        const profile = await getDealerProfile(token);
        setDealerInfo({
          name: profile.name || "",
          email: profile.email || "",
          phone: profile.phone || "",
          profileImage: profile.profileImage || "",
        });
      } catch (error) {
        console.error("Failed to fetch dealer profile:", error);
      }
    };
    fetchDealer();
  }, [session]);

  // Save handler
  const handleSave = async (field: "name" | "phone" | "profileImage") => {
    const token = localStorage.getItem("dealerToken");
    if (!token) return;

    setLoadingField(field);

    try {
      // Only send changed field (name and phone are just text)
      if (field === "profileImage") {
        // This should never be called directly. Use the file handler below.
        return;
      }
      await updateDealerProfile({ [field]: dealerInfo[field] }, token);
      setIsEditing((prev) => ({ ...prev, [field]: false }));

      // Refetch profile after update
      const profile = await getDealerProfile(token);
      setDealerInfo({
        name: profile.name || "",
        email: profile.email || "",
        phone: profile.phone || "",
        profileImage: profile.profileImage || "",
      });
    } catch (e: any) {
      alert("Update failed: " + (e.message || "Unknown error"));
    } finally {
      setLoadingField(null);
    }
  };

  // Handle text input
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setDealerInfo((prev) => ({ ...prev, [name]: value }));
  };

  // Toggle editing
  const toggleEdit = (field: "name" | "phone" | "profileImage") => {
    setIsEditing((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  // Profile image upload (UPLOAD TO CLOUDINARY)
  const handleLogoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setLoadingField("profileImage");
      try {
        // 1. Upload image to Cloudinary
        const url = await uploadToCloudinary(file);
        // 2. Save url to DB via backend
        const token = localStorage.getItem("dealerToken");
        if (!token) return;
        await updateDealerProfile({ profileImage: url }, token);

        // 3. Update state with new image URL (and refetch)
        const profile = await getDealerProfile(token);
        setDealerInfo({
          name: profile.name || "",
          email: profile.email || "",
          phone: profile.phone || "",
          profileImage: profile.profileImage || "",
        });
      } catch (err: any) {
        alert("Image upload failed: " + (err.message || "Unknown error"));
      } finally {
        setLoadingField(null);
      }
    }
  };

  if (!dealerInfo.email) {
    return <div>Loading...</div>;
  }

  return (
    <div className="p-6 rounded-lg space-y-5 items-start gap-6 w-full max-w-3xl mb-10">
      {/* Profile Picture Label */}
      <div className="flex flex-col items-start mb-2">
        <span className="text-black font-semibold text-sm mb-2">
          Profile Picture
        </span>
        <div className="relative w-36 h-36 border border-gray-300 rounded-md overflow-hidden bg-white flex items-center justify-center">
          <Image
            src={
              dealerInfo.profileImage ||
              "https://ui-avatars.com/api/?name=" +
                encodeURIComponent(dealerInfo.name || "D")
            }
            alt="Dealership Logo"
            fill
            className="object-contain"
          />
          {/* Edit icon or Save button */}
          <div className="absolute bottom-1 right-1 text-sm text-gray-600 cursor-pointer bg-white rounded px-2 py-0.5 shadow-sm z-10">
            {loadingField === "profileImage" ? (
              <span>Saving...</span>
            ) : (
              <FiEdit2
                onClick={() => {
                  toggleEdit("profileImage");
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

      {/* Name, Phone Fields */}
      <div className="flex flex-col justify-start w-full max-w-sm gap-4">
        {/* Name Field */}
        <div className="relative flex flex-col gap-1">
          <label
            htmlFor="dealer-name"
            className="text-black font-semibold text-sm mb-1"
          >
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
              <span onClick={() => handleSave("name")}>
                {loadingField === "name" ? "Saving..." : "Save"}
              </span>
            ) : (
              <FiEdit2 onClick={() => toggleEdit("name")} />
            )}
          </div>
        </div>

        {/* Phone Field */}
        <div className="relative flex flex-col gap-1">
          <label
            htmlFor="dealer-phone"
            className="text-black font-semibold text-sm mb-1"
          >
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
              <span onClick={() => handleSave("phone")}>
                {loadingField === "phone" ? "Saving..." : "Save"}
              </span>
            ) : (
              <FiEdit2 onClick={() => toggleEdit("phone")} />
            )}
          </div>
        </div>

        {/* Email (read only, not updatable) */}
        <div className="relative flex flex-col gap-1">
          <label
            htmlFor="dealer-email"
            className="text-black font-semibold text-sm mb-1"
          >
            Email
          </label>
          <input
            id="dealer-email"
            type="email"
            name="email"
            value={dealerInfo.email}
            readOnly
            className="border border-gray-300 rounded-md p-2 px-4 text-sm w-full text-black bg-gray-100 cursor-default"
            placeholder="e.g. johndoe@email.com"
          />
        </div>
      </div>
    </div>
  );
};

export default Profile;

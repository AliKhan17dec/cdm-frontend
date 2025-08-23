"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FiEdit2 } from "react-icons/fi";
import { useSession } from "next-auth/react";
import { getDealerProfile, updateDealerProfile } from "@/lib/api";
import { uploadToCloudinary } from "@/lib/cloudinary";

const API_URL = process.env.NEXT_PUBLIC_API_URL as string;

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
  const [fieldError, setFieldError] = useState<string | null>(null); // ← Error for name/phone
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Ensure backend cookie exists for Google sign-in flows
  useEffect(() => {
    async function ensureCookieAndLoad() {
      let res = await fetch(`${API_URL}/dealer/profile`, { credentials: 'include' });
      let needsSync = false;

      if (!res.ok) {
        needsSync = !!session?.user?.email;
      } else {
        const current = await res.json();
        if (session?.user?.email && current?.email !== session.user.email) {
          needsSync = true;
        } else {
          setDealerInfo({
            name: current.name || "",
            email: current.email || "",
            phone: current.phone || "",
            profileImage: current.profileImage || "",
          });
          return;
        }
      }

      if (needsSync && session?.user?.email) {
        await fetch(`${API_URL}/auth/google-login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({
            email: session.user.email,
            name: session.user.name,
            profileImage: session.user.image,
          }),
        });

        const res2 = await fetch(`${API_URL}/dealer/profile`, { credentials: 'include' });
        if (res2.ok) {
          const profile = await res2.json();
          setDealerInfo({
            name: profile.name || "",
            email: profile.email || "",
            phone: profile.phone || "",
            profileImage: profile.profileImage || "",
          });
        } else {
          setDealerInfo((p) => ({ ...p, email: "" }));
        }
      }
    }

    ensureCookieAndLoad();
  }, [session?.user?.email, session?.user?.name, session?.user?.image]);

  // Save field (name or phone)
  const handleSave = async (field: "name" | "phone" | "profileImage") => {
    setLoadingField(field);
    setFieldError(null); // Clear previous error

    try {
      if (field === "profileImage") return;

      await updateDealerProfile({ [field]: dealerInfo[field] });

      // Refresh profile
      const profile = await getDealerProfile();
      setDealerInfo({
        name: profile.name || "",
        email: profile.email || "",
        phone: profile.phone || "",
        profileImage: profile.profileImage || "",
      });

      setIsEditing((prev) => ({ ...prev, [field]: false }));
    } catch (e: any) {
      const msg = e.message || "Update failed. Please try again.";
      setFieldError(msg);
    } finally {
      setLoadingField(null);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setDealerInfo((prev) => ({ ...prev, [name]: value }));
    if (name === 'name') setFieldError(null); // Clear error while typing
  };

  const toggleEdit = (field: "name" | "phone" | "profileImage") => {
    setIsEditing((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  // Upload image to Cloudinary then save URL via backend
  const handleLogoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLoadingField("profileImage");
    try {
      const url = await uploadToCloudinary(file);
      await updateDealerProfile({ profileImage: url });
      const profile = await getDealerProfile();
      setDealerInfo({
        name: profile.name || "",
        email: profile.email || "",
        phone: profile.phone || "",
        profileImage: profile.profileImage || "",
      });
    } catch (err: any) {
      setFieldError(err.message || "Image upload failed. Please try again.");
    } finally {
      setLoadingField(null);
    }
  };

  if (!dealerInfo.email) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6 rounded-lg space-y-5 items-start gap-6 w-full max-w-3xl mb-10">
      {/* Profile Picture */}
      <div className="flex flex-col items-start mb-2">
        <span className="text-black font-semibold text-sm mb-2">Profile Picture</span>
        <div className="relative w-36 h-36 border border-gray-300 rounded-md overflow-hidden bg-white flex items-center justify-center">
          <Image
            src={
              dealerInfo.profileImage ||
              `https://ui-avatars.com/api/?name=${encodeURIComponent(dealerInfo.name || 'D')}`
            }
            alt="Dealership Logo"
            fill
            className="object-contain"
          />
          <div className="absolute bottom-1 right-1 text-sm text-gray-600 cursor-pointer bg-white rounded px-2 py-0.5 shadow-sm z-10">
            {loadingField === "profileImage" ? (
              <span>Saving...</span>
            ) : (
              <FiEdit2
                onClick={() => {
                  toggleEdit("profileImage");
                  setTimeout(() => fileInputRef.current?.click(), 0);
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

      {/* Name / Phone / Email */}
      <div className="flex flex-col justify-start w-full max-w-sm gap-4">
        {/* Name */}
        <div className="relative flex flex-col gap-1">
          <label htmlFor="dealer-name" className="text-black font-semibold text-sm mb-1">Name</label>
          <input
            id="dealer-name"
            type="text"
            name="name"
            value={dealerInfo.name}
            onChange={handleInputChange}
            readOnly={!isEditing.name}
            className={`border ${
              isEditing.name ? 'border-gray-300' : 'border-transparent'
            } rounded-md p-2 px-4 text-sm w-full text-black pr-14 ${
              isEditing.name ? "bg-white" : "bg-gray-100 cursor-default"
            }`}
            placeholder="e.g. Al-Madina Motors"
          />

          {/* Inline Error */}
          {fieldError && (
            <p className="text-red-600 text-xs mt-1 font-medium bg-red-50 px-2 py-1 rounded">
              {fieldError}
            </p>
          )}

          {/* Edit/Save Button */}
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

        {/* Phone */}
        <div className="relative flex flex-col gap-1">
          <label htmlFor="dealer-phone" className="text-black font-semibold text-sm mb-1">Phone Number</label>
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

        {/* Email (read-only) */}
        <div className="relative flex flex-col gap-1">
          <label htmlFor="dealer-email" className="text-black font-semibold text-sm mb-1">Email</label>
          <input
            id="dealer-email"
            type="email"
            name="email"
            value={dealerInfo.email}
            readOnly
            className="border border-gray-300 rounded-md p-2 px-4 text-sm w-full text-black bg-gray-100 cursor-default"
          />
        </div>
      </div>
    </div>
  );
};

export default Profile;
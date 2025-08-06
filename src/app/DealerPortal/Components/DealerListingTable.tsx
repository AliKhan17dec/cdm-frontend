import React, { useState, ChangeEvent, FormEvent } from "react";
import { MdEdit } from "react-icons/md";
import { RiDeleteBin6Fill } from "react-icons/ri";
import Image from "next/image";


// Types
type Listing = {
  id: string | number;
  year?: string | number;
  make?: string;
  model?: string;
  price?: string | number;
  averageprice?: string | number;
  originalPrice?: string | number;
  mileage?: string | number;
  engine?: string;
  horsepower?: string | number;
  drivetrain?: string;
  transmission?: string;
  fuelType?: string;
  mpg?: string | number;
  exteriorColor?: string;
  interiorColor?: string;
  condition?: string;
  location?: string;
  deal?: string;
  dealAmountBelowMarket?: string | number;
  sponsored?: string;
  features?: string;
  overview?: { [key: string]: string };
  fuelEconomy?: { [key: string]: string };
  measurements?: { [key: string]: string };
  history?: { [key: string]: string };
  safetyRatings?: { [key: string]: string };
  safety?: string[];
  options?: string[];
  mainImage?: string;
  subImages?: string[];
  images?: string[];
  createdAt?: string;
};

type DealerListingTableProps = {
  listings: Listing[];
  loadingListings: boolean;
  onDelete?: (id: string | number) => void;
  onUpdate?: (data: Listing) => Promise<void>;
};

// Only editable fields
const flatFields = [
  "title",
  "year",
  "make",
  "model",
  "price",
  "averageprice",
  "originalPrice",
  "mileage",
  "engine",
  "horsepower",
  "drivetrain",
  "transmission",
  "fuelType",
  "mpg",
  "exteriorColor",
  "interiorColor",
  "condition",
  "location",
  "deal",
  "dealAmountBelowMarket",
  "sponsored",
  "features",
];

// --- UPDATED function: handle images array fallback
const defaultEditForm = (
  listing: Listing
): Listing & { optionsInput?: string } => {
  let mainImage = listing.mainImage;
  let subImages = listing.subImages;
  // If backend only returns images array, transform it:
  if (
    (!mainImage || mainImage === "") &&
    Array.isArray(listing.images) &&
    listing.images.length > 0
  ) {
    mainImage = listing.images[0];
    subImages = listing.images.slice(1);
  }
  return {
    ...listing,
    overview: { ...(listing.overview || {}) },
    fuelEconomy: { ...(listing.fuelEconomy || {}) },
    measurements: { ...(listing.measurements || {}) },
    history: { ...(listing.history || {}) },
    safetyRatings: { ...(listing.safetyRatings || {}) },
    safety: Array.isArray(listing.safety) ? [...listing.safety] : [],
    options: Array.isArray(listing.options) ? [...listing.options] : [],
    mainImage: mainImage || "",
    subImages: Array.isArray(subImages) ? [...subImages] : [],
    images: Array.isArray(listing.images) ? [...listing.images] : [],
    optionsInput: listing.options ? listing.options.join(", ") : "",
  };
};

const DealerListingTable: React.FC<DealerListingTableProps> = ({
  listings,
  loadingListings,
  onDelete,
  onUpdate,
}) => {
  const [confirmId, setConfirmId] = useState<string | number | null>(null);
  const [editingId, setEditingId] = useState<string | number | null>(null);
  const [editForm, setEditForm] = useState<
    (Listing & { optionsInput?: string }) | null
  >(null);

  // --- HANDLERS for EDIT FIELDS ---
  const handleFlatChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setEditForm((prev) => (prev ? { ...prev, [name]: value } : prev));
  };
  const handleNestedChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    section: string
  ) => {
    const { name, value } = e.target;
    setEditForm((prev) =>
      prev
        ? {
            ...prev,
            [section]: {
              ...(prev[section as keyof typeof prev] as object),
              [name]: value,
            },
          }
        : prev
    );
  };

  const handleSafetyCheck = (e: ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    setEditForm((prev) =>
      prev
        ? {
            ...prev,
            safety: checked
              ? [...(prev.safety || []), value]
              : (prev.safety || []).filter((s) => s !== value),
          }
        : prev
    );
  };
  const handleOptionsChange = (e: ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setEditForm((prev) =>
      prev
        ? {
            ...prev,
            optionsInput: val,
            options: val
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean),
          }
        : prev
    );
  };
  const handleConditionRadio = (val: string) => {
    setEditForm((prev) => (prev ? { ...prev, condition: val } : prev));
  };

  // --- IMAGE HANDLERS ---
  const handleMainImageChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // const url = await uploadToCloudinary(file);
      const url = URL.createObjectURL(file);
      setEditForm((prev) => (prev ? { ...prev, mainImage: url } : prev));
    }
  };
  const handleEditSubImage = async (
    e: ChangeEvent<HTMLInputElement>,
    idx: number
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      // const url = await uploadToCloudinary(file);
      const url = URL.createObjectURL(file);
      setEditForm((prev) =>
        prev
          ? {
              ...prev,
              subImages: (prev.subImages || []).map((img, i) =>
                i === idx ? url : img
              ),
            }
          : prev
      );
    }
  };
  const handleAddSubImage = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // const url = await uploadToCloudinary(file);
      const url = URL.createObjectURL(file);
      setEditForm((prev) =>
        prev ? { ...prev, subImages: [...(prev.subImages || []), url] } : prev
      );
    }
  };

  // --- UPDATED: When main is removed, next sub becomes main
  const removeEditMainImage = () => {
    setEditForm((prev) => {
      if (!prev) return prev;
      if (prev.subImages && prev.subImages.length > 0) {
        const [nextMain, ...restSub] = prev.subImages;
        return { ...prev, mainImage: nextMain, subImages: restSub };
      } else {
        return { ...prev, mainImage: "" };
      }
    });
  };

  const removeEditSubImage = (idx: number) => {
    setEditForm((prev) =>
      prev
        ? {
            ...prev,
            subImages: (prev.subImages || []).filter((_, i) => i !== idx),
          }
        : prev
    );
  };

  // Handle edit open/close
  const startEdit = (listing: Listing) => {
    setEditingId(listing.id);
    setEditForm(defaultEditForm(listing));
  };

  const currentYear = new Date().getFullYear();
  const yearOptions = Array.from({ length: 40 }, (_, i) => currentYear - i);

  // --- RENDER ---
  return (
    <div className="bg-[#F8F8F8] rounded-lg border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <h2 className="text-lg font-medium text-gray-900">Listings</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-[#EFF4FA]">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-bold text-[#8F9BB3] uppercase tracking-wider">
                Vehicle
              </th>
              <th className="px-6 py-3 text-left text-xs font-bold text-[#8F9BB3] uppercase tracking-wider">
                Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-bold text-[#8F9BB3] uppercase tracking-wider">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="bg-[#F8F8F8] divide-y divide-gray-200">
            {loadingListings ? (
              <tr>
                <td colSpan={3} className="p-6 text-center text-gray-400">
                  Loading...
                </td>
              </tr>
            ) : listings.length === 0 ? (
              <tr>
                <td colSpan={3} className="p-6 text-center text-gray-400">
                  No listings yet.
                </td>
              </tr>
            ) : (
              listings.map((listing) => (
                <React.Fragment key={listing.id}>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {(listing.year || "") +
                        " " +
                        (listing.make || "") +
                        " " +
                        (listing.model || "")}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {listing.createdAt
                        ? new Date(listing.createdAt).toLocaleDateString()
                        : "-"}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div className="flex items-center space-x-2">
                        <button
                          className="p-1"
                          onClick={() => startEdit(listing)}
                          type="button"
                        >
                          <MdEdit className="w-6 h-6 text-[#444444] hover:text-gray-400" />
                        </button>
                        <button
                          className="p-1"
                          onClick={() => setConfirmId(listing.id)}
                          type="button"
                        >
                          <RiDeleteBin6Fill className="w-6 h-6 text-[#444444] hover:text-red-600" />
                        </button>
                      </div>
                      {/* Confirmation Modal */}
                      {confirmId === listing.id && (
                        <div className="fixed inset-0 flex items-center justify-center z-40 bg-black bg-opacity-40">
                          <div className="bg-white rounded shadow-lg p-6 min-w-[300px] text-center z-50">
                            <div className="mb-4 font-bold text-lg text-gray-700">
                              Delete this listing?
                            </div>
                            <div className="mb-6 text-gray-500">
                              Are you sure you want to delete <br />
                              <span className="font-semibold">
                                {(listing.year || "") +
                                  " " +
                                  (listing.make || "") +
                                  " " +
                                  (listing.model || "")}
                              </span>
                              ?
                            </div>
                            <div className="flex justify-center gap-4">
                              <button
                                className="px-4 py-1 rounded bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold"
                                onClick={() => setConfirmId(null)}
                                type="button"
                              >
                                Cancel
                              </button>
                              <button
                                className="px-4 py-1 rounded bg-[#d32f2f] text-white font-semibold hover:bg-[#b71c1c]"
                                onClick={() => {
                                  if (onDelete) onDelete(listing.id);
                                  setConfirmId(null);
                                }}
                                type="button"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </td>
                  </tr>
                  {/* Edit Row */}
                  {editingId === listing.id && editForm && (
                    <tr>
                      <td colSpan={3}>
                        <form
                          className="bg-white p-4 rounded shadow flex flex-col gap-3"
                          onSubmit={async (e: FormEvent<HTMLFormElement>) => {
                            e.preventDefault();
                            // Only convert 'year' to number!
                            const updated: Listing & { optionsInput?: string } =
                              {
                                ...editForm,
                                year: editForm.year
                                  ? Number(editForm.year)
                                  : undefined,
                                images: [
                                  editForm.mainImage,
                                  ...(editForm.subImages || []),
                                ].filter(
                                  (x): x is string =>
                                    typeof x === "string" && !!x
                                ),
                              };

                            // Remove optionsInput before sending to backend!
                            const { optionsInput, ...payload } = updated;
                            if (onUpdate) await onUpdate(payload);
                            setEditingId(null);
                          }}
                        >
                          {/* IMAGE SECTION */}
                          <div>
                            <div className="mb-2 font-bold text-gray-700">
                              Edit Images
                            </div>
                            <div className="flex gap-4 items-center">
                              {/* Main Image */}
                              <div className="relative w-28 h-20 border border-gray-400 rounded overflow-hidden flex items-center justify-center">
                                {editForm.mainImage ? (
                                  <>
                                    <Image
                                      src={editForm.mainImage}
                                      alt="Main"
                                      fill
                                      unoptimized
                                      className="object-contain"
                                    />
                                    <label className="absolute top-1 right-1 bg-white bg-opacity-80 rounded-full p-1 cursor-pointer hover:bg-purple-100">
                                      <MdEdit className="w-5 h-5 text-[#7800B0]" />
                                      <input
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={handleMainImageChange}
                                      />
                                    </label>
                                    <button
                                      type="button"
                                      className="absolute bottom-1 right-1 w-5 h-5 bg-white rounded-full text-red-500 font-bold text-xs"
                                      onClick={removeEditMainImage}
                                    >
                                      ×
                                    </button>
                                  </>
                                ) : (
                                  <label className="text-xs text-gray-500 cursor-pointer w-full h-full flex flex-col items-center justify-center">
                                    Main Image
                                    <input
                                      type="file"
                                      accept="image/*"
                                      onChange={handleMainImageChange}
                                      className="hidden"
                                    />
                                  </label>
                                )}
                              </div>
                              {/* Sub Images */}
                              <div className="flex flex-wrap gap-2 items-center">
                                {(editForm.subImages || []).map((img, idx) => (
                                  <div
                                    key={idx}
                                    className="relative w-16 h-16 border border-gray-400 rounded overflow-hidden"
                                  >
                                    <Image
                                      src={img}
                                      alt={`Sub ${idx}`}
                                      fill
                                      unoptimized
                                      className="object-cover"
                                    />
                                    <label className="absolute top-0 right-0 bg-white bg-opacity-80 rounded-full p-1 cursor-pointer hover:bg-purple-100 z-10">
                                      <MdEdit className="w-4 h-4 text-[#7800B0]" />
                                      <input
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={(e) =>
                                          handleEditSubImage(e, idx)
                                        }
                                      />
                                    </label>
                                    <button
                                      type="button"
                                      className="absolute bottom-0 right-0 w-4 h-4 bg-white rounded-full text-red-500 font-bold text-xs"
                                      onClick={() => removeEditSubImage(idx)}
                                    >
                                      ×
                                    </button>
                                  </div>
                                ))}
                                <label className="w-16 h-16 border border-dashed border-gray-400 rounded flex items-center justify-center text-xs text-gray-500 cursor-pointer">
                                  +
                                  <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleAddSubImage}
                                    className="hidden"
                                  />
                                </label>
                              </div>
                            </div>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                            {flatFields.map((key) => {
                              if (key === "condition") return null;
                              if (key === "year") {
                                let selectValue =
                                  editForm[key as keyof typeof editForm];
                                if (
                                  typeof selectValue !== "string" &&
                                  typeof selectValue !== "number" &&
                                  !Array.isArray(selectValue)
                                ) {
                                  selectValue = "";
                                }
                                return (
                                  <select
                                    key={key}
                                    name={key}
                                    value={selectValue}
                                    onChange={handleFlatChange}
                                    className="border p-1 rounded text-sm text-black h-8"
                                  >
                                    <option value="">Select Year</option>
                                    {yearOptions.map((year) => (
                                      <option key={year} value={year}>
                                        {year}
                                      </option>
                                    ))}
                                  </select>
                                );
                              }
                              const value =
                                editForm[key as keyof typeof editForm];
                              const inputValue =
                                typeof value === "string" ||
                                typeof value === "number"
                                  ? value
                                  : "";
                              return (
                                <input
                                  key={key}
                                  type="text"
                                  name={key}
                                  value={inputValue}
                                  placeholder={
                                    key.charAt(0).toUpperCase() + key.slice(1)
                                  }
                                  onChange={handleFlatChange}
                                  className="border p-2 rounded text-sm text-black"
                                />
                              );
                            })}
                          </div>

                          {/* Radio for Condition */}
                          <div className="flex gap-6 items-center">
                            <label className="flex items-center gap-2 text-sm text-gray-700">
                              <input
                                type="radio"
                                name="condition"
                                value="New"
                                checked={editForm?.condition === "New"}
                                onChange={() => handleConditionRadio("New")}
                                className="accent-[#7800B0]"
                              />
                              New
                            </label>
                            <label className="flex items-center gap-2 text-sm text-gray-700">
                              <input
                                type="radio"
                                name="condition"
                                value="Used"
                                checked={editForm?.condition === "Used"}
                                onChange={() => handleConditionRadio("Used")}
                                className="accent-[#7800B0]"
                              />
                              Used
                            </label>
                          </div>
                          {/* Overview */}
                          <div className="grid grid-cols-5 gap-2 text-black">
                            {["trim", "vin", "stockNumber", "bodyType"].map(
                              (field) => (
                                <input
                                  key={field}
                                  type="text"
                                  name={field}
                                  value={editForm?.overview?.[field] || ""}
                                  placeholder={
                                    field.charAt(0).toUpperCase() +
                                    field.slice(1)
                                  }
                                  onChange={(e) =>
                                    handleNestedChange(e, "overview")
                                  }
                                  className="border p-2 rounded text-sm"
                                />
                              )
                            )}
                          </div>
                          {/* Fuel Economy */}
                          <div className="grid grid-cols-4 gap-2 text-black">
                            {["tankSize", "city", "highway", "combined"].map(
                              (field) => (
                                <input
                                  key={field}
                                  type="text"
                                  name={field}
                                  value={editForm?.fuelEconomy?.[field] || ""}
                                  placeholder={
                                    field.charAt(0).toUpperCase() +
                                    field.slice(1)
                                  }
                                  onChange={(e) =>
                                    handleNestedChange(e, "fuelEconomy")
                                  }
                                  className="border p-2 rounded text-sm"
                                />
                              )
                            )}
                          </div>
                          {/* Measurements */}
                          <div className="grid grid-cols-4 gap-2 text-black">
                            {[
                              "doors",
                              "frontLegroom",
                              "backLegroom",
                              "cargoVolume",
                            ].map((field) => (
                              <input
                                key={field}
                                type="text"
                                name={field}
                                value={editForm?.measurements?.[field] || ""}
                                placeholder={
                                  field.charAt(0).toUpperCase() + field.slice(1)
                                }
                                onChange={(e) =>
                                  handleNestedChange(e, "measurements")
                                }
                                className="border p-2 rounded text-sm"
                              />
                            ))}
                          </div>
                          {/* Safety (checkboxes) */}
                          <div className="col-span-full text-black">
                            <label className="block text-sm font-medium">
                              Safety Features
                            </label>
                            <div className="flex gap-4 flex-wrap">
                              {[
                                "ABS Brakes",
                                "Curtain Airbags",
                                "Adaptive Cruise Control",
                                "Driver Airbag",
                                "Backup Camera",
                                "Front Side Airbags",
                                "Blind Spot Monitoring",
                                "Passenger Airbag",
                              ].map((item) => (
                                <label
                                  key={item}
                                  className="flex items-center gap-1 text-sm"
                                >
                                  <input
                                    type="checkbox"
                                    value={item}
                                    checked={
                                      editForm?.safety?.includes(item) || false
                                    }
                                    onChange={handleSafetyCheck}
                                  />{" "}
                                  {item}
                                </label>
                              ))}
                            </div>
                          </div>
                          {/* Options (comma separated) */}
                          <input
                            type="text"
                            value={editForm.optionsInput ?? ""}
                            onChange={handleOptionsChange}
                            placeholder="Options (comma separated, e.g. Bluetooth, Backup Camera)"
                            className="border p-2 rounded text-sm text-black"
                          />
                          {/* History */}
                          <div className="grid grid-cols-3 gap-2 text-black">
                            {["accidentCount", "ownerCount"].map((field) => (
                              <input
                                key={field}
                                type="text"
                                name={field}
                                value={editForm?.history?.[field] || ""}
                                placeholder={
                                  field.charAt(0).toUpperCase() + field.slice(1)
                                }
                                onChange={(e) =>
                                  handleNestedChange(e, "history")
                                }
                                className="border p-2 rounded text-sm"
                              />
                            ))}
                            <select
                              name="hasCleanTitle"
                              value={editForm?.history?.hasCleanTitle || "true"}
                              onChange={(e) => handleNestedChange(e, "history")}
                              className="border p-2 rounded text-sm"
                            >
                              <option value="true">Clean Title</option>
                              <option value="false">Not Clean Title</option>
                            </select>
                          </div>
                          {/* Safety Ratings */}
                          <div className="grid grid-cols-4 gap-2 text-black">
                            {["overall", "side", "frontal", "rollover"].map(
                              (field) => (
                                <input
                                  key={field}
                                  type="text"
                                  name={field}
                                  value={editForm?.safetyRatings?.[field] || ""}
                                  placeholder={
                                    field.charAt(0).toUpperCase() +
                                    field.slice(1)
                                  }
                                  onChange={(e) =>
                                    handleNestedChange(e, "safetyRatings")
                                  }
                                  className="border p-2 rounded text-sm"
                                />
                              )
                            )}
                          </div>
                          <div className="flex gap-4 mt-2">
                            <button
                              type="submit"
                              className="bg-[#7800B0] border-2 border-[#7800B0] hover:bg-transparent hover:text-[#7800B0] text-white px-3 py-1 rounded transition-all duration-300"
                            >
                              Save
                            </button>
                            <button
                              type="button"
                              className="bg-gray-400 border-2 border-gray-400 hover:bg-transparent hover:text-gray-400 px-3 text-white py-1 rounded transition-all duration-300"
                              onClick={() => setEditingId(null)}
                            >
                              Cancel
                            </button>
                          </div>
                        </form>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DealerListingTable;

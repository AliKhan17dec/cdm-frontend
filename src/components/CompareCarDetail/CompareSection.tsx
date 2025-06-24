"use client";

import React, { useState } from "react";

interface Vehicle {
  id: number;
  year: number;
  make: string;
  model: string;
  price: number;
  msrpText?: string;
  trims: string[];
  image: string;
  selectedTrim: string;
  yearsProduced: string;
  averagePrice: string;
  listings: number;
}

const vehiclesData: Vehicle[] = [
  {
    id: 1,
    year: 2025,
    make: "Volkswagen",
    model: "Jetta",
    price: 22495,
    msrpText: "MSRP",
    trims: ["S FWD", "SE FWD", "SEL FWD"],
    image:
      "/Rectangle 30.svg",
    selectedTrim: "S FWD",
    yearsProduced: "1980-Present",
    averagePrice: "$14,506",
    listings: 9191,
  },
  {
    id: 2,
    year: 2025,
    make: "Toyota",
    model: "Camry",
    price: 28700,
    msrpText: "MSRP",
    trims: ["LE FWD", "XLE FWD", "SE FWD"],
    image:
      "/Rectangle 30.svg",
    selectedTrim: "LE FWD",
    yearsProduced: "1983-Present",
    averagePrice: "$20,619",
    listings: 9058,
  },
];

// Ratings & Reviews Data Structure
const ratingsReviewsData = [
  {
    label: "User reviews",
    values: [
      {
        stars: 5,
        rating: 4.4,
        linkText: "See Reviews",
        linkHref: "#",
      },
      {
        stars: 5,
        rating: 4.3,
        linkText: "See Review",
        linkHref: "#",
      },
    ],
  },
  {
    label: "Expert reviews",
    values: [
      {
        scoreText: "7.3 out of 10",
        linkText: "Read Full Review",
        linkHref: "#",
      },
      {
        scoreText: "8.0 out of 10",
        linkText: "Read Full Review",
        linkHref: "#",
      },
    ],
  },
  {
    label: "Pros & cons",
    values: [
      {
        pros: [
          "Fuel-efficient",
          "Fun to drive",
          "Spacious",
        ],
        cons: [
          "Frustrating controls",
          "No hybrid option",
          "All-wheel drive is not available",
        ],
      },
      {
        pros: [
          "Fuel-efficient",
          "Competitively priced",
          "All-wheel drive available on every trim",
        ],
        cons: [
          "Noisy engine",
          "Finicky voice assistant",
        ],
      },
    ],
  },
  {
    label: "Summary",
    values: [
      {
        paragraphs: [
          "At a base price under $23,500, the 2025 Volkswagen Jetta offers plenty of passenger space, a large trunk, and a fuel-efficient engine with plenty of zip. This year, Volkswagen tweaks this compact sedan’s styling, improves the interior, upgrades the handling, and adds more standard technology. Driving enthusiasts will appreciate the affordable Sport trim and the continued existence of the Volkswagen Jetta GLI, which still offers a manual transmission. This review is based on our experience with the Jetta SEL, which looks and feels more upscale than its price.",
          "Verdict: While the changes to the 2025 VW Jetta are appealing, some are missteps, such as the touch-sensing climate control system interface. Also, the Jetta isn’t a leader in its segment regarding safety ratings. Nevertheless, its sensible German design and engineering shine through, giving it a distinctive driving experience unlike other compact cars.",
        ],
      },
      {
        paragraphs: [
          "The Camry is a perennial favorite among families. It’s earned its popularity, with a reputation for reliability and safety, but it also hasn’t had as many competitors to contend with as its crossover siblings have. The few rivals it does have are all either new or recently refreshed, and now, the same can be said of the Camry. For 2025 it debuts a new look, new features, and a new hybrid powertrain, and it sets a new baseline standard for the high-selling midsize sedan.",
          "Verdict: Toyota knows its audience. The new 2025 Toyota Camry gives the people what they want, with up-to-date styling and tech, a strong value proposition helped along by excellent fuel economy, and, most importantly, no fatal flaws that might push a brand loyalist out of their comfort zone.",
        ],
      },
    ],
  },
  {
    label: "Video",
    values: [
      {
        content: "No video found",
      },
      {
        content: (
          <a href="#" className="block mx-auto w-[320px]">
            <img
              src="/image 36.svg"
              alt="2025 Camry Video"
              className="rounded-lg mx-auto"
            />
          </a>
        ),
      },
    ],
  },
];

// const featuresData = [
//   {
//     group: "Engine",
//     rows: [
//       { label: "Engine", values: ["1.5L 158 hp I4", "2.5L 225 hp I4 Hybrid"], isHeader: true },
//       { label: "Drive Train", values: ["FWD", "FWD"] },
//       { label: "Seating Capacity", values: ["5", "5"] },
//       { label: "EV Battery Capacity", values: ["---", "101 kWh"] },
//       { label: "MPG City", values: ["29", "53"] },
//       { label: "MPG Highway", values: ["39", "50"] },
//       { label: "MPG City", values: ["29", "53"] },
//     ],
//   },
//   {
//     group: "Engine",
//     rows: [
//       { label: "Engine Name", values: ["1.5L 158 hp I4", "2.5L 225 hp I4 Hybrid"], isHeader: true },
//       { label: "Drivetrain", values: ["FWD", "FWD"] },
//     ],
//   },
//   {
//     group: "Fuel Economy",
//     rows: [
//       { label: "EV Battery Capacity", values: ["---", "101 kWh"] },
//       { label: "MPG City", values: ["29", "53"] },
//       { label: "MPG Highway", values: ["39", "50"] },
//     ],
//   },
//   {
//     group: "Interior",
//     rows: [{ label: "Seating Capacity", values: ["5", "5"] }],
//   },
//   {
//     group: "Safety",
//     rows: [
//       { label: "Front Crash Overall", values: ["4", "5"] },
//       { label: "Side Crash Overall", values: ["5", "5"] },
//     ],
//   },
//   {
//     group: "Dimensions & Capacity",
//     rows: [
//       { label: "Cargo Space", values: ["141 cu ft", "151 cu ft"] },
//       { label: "Curb Weight", values: ["3012 lbs", "3450 lbs"] },
//       { label: "Height", values: ["57.7 in", "58.9 in"] },
//       { label: "Length", values: ["186.5 in", "193.5 in"] },
//       { label: "Width", values: ["80.2 in", "72.4 in"] },
//       { label: "Wheelbase", values: ["105.7 in", "111.2 in"] },
//       { label: "Maximum Payload", values: ["893 lbs", "925 lbs"] },
//       { label: "Number of doors", values: ["4", "4"], isLastRow: true },
//     ],
//   },
// ];

export default function VehicleCompare() {
  const [vehicles, setVehicles] = useState(vehiclesData);

  const handleTrimChange = (id: number, trim: string) => {
    setVehicles((prev) =>
      prev.map((v) => (v.id === id ? { ...v, selectedTrim: trim } : v))
    );
  };

  return (
    <div className="max-w-[1200px] mx-auto space-y-14 mt-24">
      {/* Vehicle Cards */}
      <div className="flex gap-6 rounded-xl p-8">
        <div className="flex gap-8 flex-1 bg-[#EFE3F5] rounded-xl p-8">
          {vehicles.map((vehicle, index) => (
            <div
              key={vehicle.id}
              className="flex flex-col rounded-lg p-6 w-full max-w-[420px] relative"
            >
              <img
                src={vehicle.image}
                alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
                className="rounded-lg object-cover max-h-[210px] w-full"
              />
              <div className="mt-6 flex items-start justify-between">
                <h3 className="font-semibold text-gray-900 text-lg leading-tight">
                  {vehicle.year} {vehicle.make} {vehicle.model}
                </h3>
                <div className="text-[#7800B0] font-semibold text-lg flex items-baseline gap-1">
                  ${vehicle.price.toLocaleString()}
                  <span className="text-xs font-normal text-gray-400 mt-[4px]">
                    MSRP
                  </span>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between">
                <select
                  className="rounded-full bg-white border border-gray-300 px-5 py-2 text-base text-gray-700 w-36 cursor-pointer focus:outline-none"
                  value={vehicle.selectedTrim}
                  onChange={(e) => handleTrimChange(vehicle.id, e.target.value)}
                >
                  {vehicle.trims.map((trim) => (
                    <option key={trim} value={trim}>
                      {trim}
                    </option>
                  ))}
                </select>
                <button className="text-sm font-semibold text-gray-800 underline hover:text-black">
                  Over View
                </button>
              </div>

              <div className="mt-6 flex gap-5">
                <button className="bg-[#7800B0] text-white rounded-full px-8 py-3 text-base font-semibold hover:bg-purple-800 transition">
                  Change Vehicle
                </button>
                <button className="border border-[#7800B0] text-purple-700 rounded-full px-8 py-3 text-base font-semibold hover:bg-purple-700 hover:text-white transition">
                  Shop Now
                </button>
              </div>

              {index === 0 && (
                <div className="absolute top-8 right-0 h-[98%] w-[1px] bg-gray-300" />
              )}
            </div>
          ))}
        </div>

        {/* Add Vehicle Box */}
        <div className="flex flex-col items-center justify-center bg-[#EFE3F5] rounded-xl w-32 cursor-pointer hover:bg-purple-300 transition">
          <button className="bg-[#7800B0] rounded-full w-14 h-14 flex items-center justify-center mb-3 text-white text-4xl leading-none">
            +
          </button>
          <span className="text-gray-900 text-base select-none">Add Vehicle</span>
        </div>
      </div>

      {/* Compare EVs Table */}
      <div className="rounded-lg p-8">
  <h2 className="text-lg font-semibold mb-6 text-black">Compare EVs</h2>

  {/* 1. Wrap in an overflow-hidden rounded container */}
  <div className="overflow-hidden rounded-2xl border border-gray-300">
    <table className="w-full border-collapse text-base">
      
      <tbody>
        <tr className="bg-purple-100">
          <td className="font-semibold py-3 px-6 border-t text-black border-purple-200">
            Years produced
          </td>
          {vehicles.map((v) => (
            <td
              key={v.id}
              className="text-center py-3 px-8 border-t border-l text-black border-purple-200"
            >
              {v.yearsProduced}
            </td>
          ))}
        </tr>
        <tr>
          <td className="font-normal text-black py-3 px-6 border-t border-purple-200">
            MSRP
          </td>
          {vehicles.map((v) => (
            <td
              key={v.id}
              className="text-center text-black py-3 px-8 border-t border-l border-purple-200"
            >
              ${v.price.toLocaleString()}
            </td>
          ))}
        </tr>
        <tr className="bg-purple-100">
          <td className="font-normal text-black py-3 px-6 border-t border-purple-200">
            Average price
          </td>
          {vehicles.map((v) => (
            <td
              key={v.id}
              className="text-center text-black py-3 px-8 border-t border-l border-purple-200"
            >
              {v.averagePrice}
            </td>
          ))}
        </tr>
        <tr>
          <td className="font-normal text-black py-3 px-6 border-t border-b border-purple-200">
            Listings
          </td>
          {vehicles.map((v, idx) => (
            <td
              key={v.id}
              className={`
                text-center py-3 px-8
                border-t text-black border-b border-l border-purple-200
                ${idx === vehicles.length - 1 ? "border-r border-purple-200" : ""}
              `}
            >
              {v.listings}
              <br />
              <a
                href="#"
                className="text-[#7800B0] text-sm underline hover:text-purple-800"
              >
                Shop all listing
              </a>
            </td>
          ))}
        </tr>
      </tbody>
    </table>
  </div>
</div>
{/* Ratings & Reviews Section */}
      <div className="w-full p-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-5">
          Ratings & Reviews
        </h2>
        <div className="overflow-hidden rounded-2xl bg-[#EFE3F5] border-[1px] border-[#DADADA]">
          <table className="w-full text-base border-separate border-spacing-0">
            <tbody>
              {/* Empty first row for spacing alignment */}
              <tr>
                <td className="w-1/5"></td>
                <td className="w-2/5"></td>
                <td className="w-2/5"></td>
              </tr>

              {ratingsReviewsData.map(({ label, values }, rowIndex) => (
                <tr
                  key={label}
                  className={rowIndex % 2 === 1 ? "bg-white" : ""}
                >
                  <td className="py-4 px-4 font-semibold text-gray-800 text-left align-top">
                    {label}
                  </td>

                  {values.map((val, idx) => (
                    <td
                      key={idx}
                      className={`py-4 px-4 text-center align-top border-l-[1px] border-r-[1px] border-[#DADADA] ${
                        idx === values.length - 1 ? "border-r" : ""
                      }`}
                    >
                      {/* Render content based on label */}

                      {/* User reviews */}
                      {"stars" in val && (
                        <div className="flex flex-col items-center gap-1">
                          <div className="flex items-center gap-2 justify-center">
                            <span className="text-[#FFD600] text-xl">★★★★★</span>
                            <span className="font-semibold text-lg text-gray-800">
                              {val.rating}
                            </span>
                          </div>
                          <a
                            href={val.linkHref}
                            className="text-[#7800B0] text-sm underline"
                          >
                            {val.linkText}
                          </a>
                        </div>
                      )}

                      {/* Expert reviews */}
                      {"scoreText" in val && (
                        <>
                          <div className="font-semibold text-gray-800">
                            {val.scoreText}
                          </div>
                          <a
                            href={val.linkHref}
                            className="text-[#7800B0] text-sm underline font-normal"
                          >
                            {val.linkText}
                          </a>
                        </>
                      )}

                      {/* Pros & cons */}
                      {"pros" in val && (
                        <>
                          <div className="font-semibold text-black">Pros</div>
                          <ul className="ml-0 mt-1 text-gray-700 text-sm list-none">
                            {val.pros.map((pro, i) => (
                              <li key={i} className="flex items-center gap-2">
                                <span className="text-green-500 text-lg">●</span> {pro}
                              </li>
                            ))}
                          </ul>
                          <div className="font-semibold text-black mt-3">Cons</div>
                          <ul className="ml-0 mt-1 text-gray-700 text-sm list-none">
                            {val.cons.map((con, i) => (
                              <li key={i} className="flex items-center gap-2">
                                <span className="text-yellow-600 text-lg">⦻</span> {con}
                              </li>
                            ))}
                          </ul>
                        </>
                      )}

                      {/* Summary */}
                      {"paragraphs" in val && (
                        <>
                          {val.paragraphs.map((para, i) => (
                            <p key={i} className="mb-3 text-left text-gray-800 text-sm">
                              {para}
                            </p>
                          ))}
                        </>
                      )}

                      {/* Video */}
                      {"content" in val && <>{val.content}</>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

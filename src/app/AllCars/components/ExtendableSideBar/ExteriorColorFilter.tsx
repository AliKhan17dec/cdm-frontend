"use client"

import { useState } from "react"
import { ChevronDownIcon } from "@heroicons/react/24/outline"

type ColorOption = {
  name: string
  count: number
  color: string
  isRainbow?: boolean
  border?: string
}

const COLORS: ColorOption[] = [
  { name: "Black", count: 10247, color: "#000" },
  { name: "Blue", count: 3913, color: "#00A9F4" },
  { name: "Brown", count: 319, color: "#9C640C" },
  { name: "Gold", count: 77, color: "#FFD600" },
  { name: "Gray", count: 7925, color: "#CDD0D1" },
  { name: "Green", count: 587, color: "#09C002" },
  { name: "Orange", count: 124, color: "#FF8500" },
  { name: "Pink", count: 2, color: "#FE2AAF" },
  { name: "Pur le", count: 29, color: "#A020F0" }, // Intentional typo as in screenshot
  { name: "Red", count: 2535, color: "#F8413A" },
  { name: "Silver", count: 4115, color: "#E2E7EB" },
  { name: "Teal", count: 32, color: "#23A6B1" },
  { name: "White", count: 9965, color: "#fff", border: "#EEE" },
  { name: "Yellow", count: 49, color: "#FFE018" },
  {
    name: "Unknown", count: 2756,
    color: "linear-gradient(90deg,#F80759,#FFD200,#25F7D0,#0012F5,#F80759)",
    isRainbow: true
  }
]

export default function ExteriorColorFilter() {
  const [open, setOpen] = useState<boolean>(false)
  const [checked, setChecked] = useState<boolean[]>(Array(COLORS.length).fill(false))

  // Handle check toggle
  function handleToggle(idx: number) {
    setChecked(list => {
      const copy = [...list]
      copy[idx] = !copy[idx]
      return copy
    })
  }

  return (
    <div className="border-b border-gray-200 pb-4 bg-white">
      {/* Header */}
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center justify-between w-full text-left"
        type="button"
      >
        <span className="font-medium text-black text-lg">Exterior color</span>
        <ChevronDownIcon
          className={`h-5 w-5 text-black transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="mt-2">
          {COLORS.map((col, i) => (
            <label
              key={col.name}
              className="flex items-center cursor-pointer gap-3 mb-1.5 pl-0.5 group select-none"
            >
              {/* Custom Checkbox */}
              <span className="relative flex items-center justify-center w-6 h-6">
                <input
                  type="checkbox"
                  checked={checked[i]}
                  onChange={() => handleToggle(i)}
                  className="peer appearance-none w-6 h-6 rounded-md border-2 border-gray-300 bg-white checked:bg-white checked:border-[#A020F0] focus:ring-0 transition-all"
                  aria-label={`Select ${col.name}`}
                />
                {/* Checkmark */}
                <svg
                  className="pointer-events-none absolute left-1 top-1 w-4 h-4 text-[#A020F0] opacity-0 peer-checked:opacity-100"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="4,10 8,15 16,6" />
                </svg>
              </span>
              {/* Color Dot */}
              <span
                className="inline-block h-5 w-5 rounded-full mr-2 border border-gray-300 flex-shrink-0"
                style={{
                  background: col.isRainbow ? col.color : undefined,
                  backgroundColor: !col.isRainbow ? col.color : undefined,
                  borderColor: col.border ? col.border : "#e5e7eb"
                }}
              />
              {/* Label */}
              <span className="text-[16px] font-normal text-black">
                {col.name} <span className="text-[15px] text-gray-600 font-normal">({col.count.toLocaleString()})</span>
              </span>
            </label>
          ))}
        </div>
      )}
    </div>
  )
}

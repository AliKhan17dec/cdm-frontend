"use client"

import { useState } from "react"
import { ChevronDownIcon } from "@heroicons/react/24/outline"

const YEARS = Array.from({ length: 2026 - 1966 + 1 }, (_, i) => 1966 + i)

export default function YearsFilter() {
  const [open, setOpen] = useState(false)
  const [minYear, setMinYear] = useState(1966)
  const [maxYear, setMaxYear] = useState(2026)

  return (
    <div className="border-b border-gray-200 pb-4 bg-white">
      {/* Header */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center justify-between w-full text-left"
      >
        <span className="font-medium text-black text-lg">Years</span>
        <ChevronDownIcon
          className={`h-5 w-5 text-gray-800 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="mt-4 px-1">
          {/* Labels */}
          <div className="flex items-center mb-1 text-sm font-normal text-black">
            <span className="mr-16">Min</span>
            <span className="ml-10">Max</span>
          </div>
          {/* Dropdown Pills */}
          <div className="flex items-center gap-3">
            {/* Min Year Dropdown */}
            <div className="relative">
              <select
                value={minYear}
                onChange={e => setMinYear(Number(e.target.value))}
                className="appearance-none bg-gray-100 text-black text-sm font-medium rounded-full px-7 py-3 pr-8 shadow-inner outline-none cursor-pointer border-none"
                style={{ width: "92px" }}
              >
                {YEARS.map(y => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
              <ChevronDownIcon className="pointer-events-none absolute right-2 top-1/2 h-5 w-5 text-gray-800 -translate-y-1/2" />
            </div>
            <span className="mx-1 text-base text-black">to</span>
            {/* Max Year Dropdown */}
            <div className="relative">
              <select
                value={maxYear}
                onChange={e => setMaxYear(Number(e.target.value))}
                className="appearance-none bg-gray-100 text-black text-sm font-medium rounded-full px-7 py-3 pr-8 shadow-inner outline-none cursor-pointer border-none"
                style={{ width: "92px" }}
              >
                {YEARS.map(y => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
              <ChevronDownIcon className="pointer-events-none absolute right-2 top-1/2 h-5 w-5 text-gray-800 -translate-y-1/2" />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

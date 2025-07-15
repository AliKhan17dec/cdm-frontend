"use client"

import { useState, useRef } from "react"
import { ChevronDownIcon } from "@heroicons/react/24/outline"

const MIN = 1500
const MAX = 1000000
const STEP = 500

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val))
}

export default function PriceAndPayment() {
  const [open, setOpen] = useState(false)
  const [range, setRange] = useState<[number, number]>([MIN, MAX])
  const [drag, setDrag] = useState<null | 0 | 1>(null)
  const slider = useRef<HTMLDivElement | null>(null)

  // Track whether dragging (locally, without window listeners)
  function handlePointerDown(idx: 0 | 1) {
    setDrag(idx)
  }

  function handlePointerUp() {
    setDrag(null)
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (drag === null || !slider.current) return

    const rect = slider.current.getBoundingClientRect()
    const clientX = e.clientX
    const percent = clamp((clientX - rect.left) / rect.width, 0, 1)
    const rawVal = MIN + percent * (MAX - MIN)
    let newVal = Math.round(rawVal / STEP) * STEP
    const [min, max] = range

    if (drag === 0) {
      newVal = clamp(newVal, MIN, max - STEP)
      setRange([newVal, max])
    } else if (drag === 1) {
      newVal = clamp(newVal, min + STEP, MAX)
      setRange([min, newVal])
    }
  }

  return (
    <div className="border-b border-gray-200 pb-4">
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center justify-between w-full text-left"
      >
        <span className="font-medium text-black">Price & payment</span>
        <ChevronDownIcon
          className={`h-5 w-5 text-black transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="mt-4 bg-white rounded-lg p-5">
          <div className="flex items-center justify-between mb-4">
            <span className="text-base font-medium text-black">Vehicle price</span>
            <button className="text-[#7800B0] text-sm font-semibold hover:underline">
              See Finance
            </button>
          </div>
          <div className="flex justify-between items-end mb-2">
            <div className="flex flex-col items-center">
              <span className="text-xs text-black mb-2">Min</span>
              <span className="flex items-center justify-center rounded-full bg-gray-100 w-24 h-12 text-sm font-normal text-black shadow-inner">
                ${range[0].toLocaleString()}
              </span>
            </div>
            <span className="mx-2 text-base text-black mb-4">to</span>
            <div className="flex flex-col items-center">
              <span className="text-xs text-black mb-2">Max</span>
              <span className="flex items-center justify-center rounded-full bg-gray-100 w-24 h-12 text-sm font-normal text-black shadow-inner">
                ${range[1].toLocaleString()}
              </span>
            </div>
          </div>
          {/* --- Dual-thumb Slider --- */}
          <div
            className="relative h-8 my-8 select-none"
            ref={slider}
            // Handle pointer move only while dragging
            onPointerMove={drag !== null ? handlePointerMove : undefined}
            onPointerUp={drag !== null ? handlePointerUp : undefined}
            onPointerLeave={drag !== null ? handlePointerUp : undefined}
            style={{ touchAction: "none" }} // Allows smooth pointer events for touch/mouse
          >
            {/* Slider background */}
            <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-2 bg-gray-200 rounded-full" />
            {/* Selected range */}
            <div
              className="absolute top-1/2 -translate-y-1/2 h-2 bg-[#7800B0] rounded-full"
              style={{
                left: `${((range[0] - MIN) / (MAX - MIN)) * 100}%`,
                width: `${((range[1] - range[0]) / (MAX - MIN)) * 100}%`,
              }}
            />
            {/* Thumbs */}
            {[0, 1].map(idx => (
              <button
                key={idx}
                type="button"
                aria-label={idx === 0 ? "Min price" : "Max price"}
                onPointerDown={() => handlePointerDown(idx as 0 | 1)}
                className="absolute top-1/2 -translate-y-1/2 z-10 cursor-pointer outline-none border-none"
                style={{
                  left: `calc(${((range[idx] - MIN) / (MAX - MIN)) * 100}% - 15px)`,
                  touchAction: "none"
                }}
              >
                <div className="h-4 w-4 rounded-full bg-white flex items-center justify-center shadow">
                  <div className="h-3.5 w-3.5 rounded-full bg-[#7800B0]" />
                </div>
              </button>
            ))}
          </div>
          {/* --- End Dual-thumb Slider --- */}
          <div className="text-center mb-3">
            <div className="text-gray-600 text-sm mb-1">Estimated max payment</div>
            <div className="text-3xl font-semibold text-black mb-1 leading-none">
              $2,000<span className="text-2xl font-bold align-top">+/mo</span>
            </div>
          </div>
          <button className="w-full bg-[#7800B0] hover:bg-[#620091] text-white text-lg font-normal rounded-full py-3 mb-5 transition-colors">
            Get personalized
          </button>
          <ul className="text-left text-sm text-black mb-4 pl-4 space-y-1">
            <li className="list-disc font-normal">NO impact to your credit score</li>
            <li className="list-disc font-normal">Real rates, not estimates</li>
            <li className="list-disc font-normal">See vehicles in your budget</li>
          </ul>
          <div className="text-xs text-black text-left">
            Estimated payments are for informational purposes only, and do not represent a financing offer or guarantee of credit from the relevant seller.
          </div>
        </div>
      )}
    </div>
  )
}

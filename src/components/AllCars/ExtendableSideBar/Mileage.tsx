import { ChevronDownIcon } from "@heroicons/react/24/outline"
import { useState } from "react";

export default function Mileage() {
  const [open, setOpen] = useState(false);
  const [mileage, setMileage] = useState(0);

  return (
    <div className="border-b border-gray-200 pb-4">
      <button
        onClick={() => setOpen(open => !open)}
        className="flex items-center justify-between w-full text-left"
      >
        <span className="font-medium text-black">Mileage</span>
        <ChevronDownIcon
          className={`h-5 w-5 text-black transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="mt-4 bg-white p-4 rounded-lg">
          <div className="mb-2 text-black text-lg font-normal">
            {mileage === 0 ? "Any" : `${mileage.toLocaleString()} mi`}
          </div>
          <div className="flex items-center">
            <input
              type="range"
              min={0}
              max={200000}
              step={5000}
              value={mileage}
              onChange={e => setMileage(Number(e.target.value))}
              className="w-full accent-[#7800B0] h-2 rounded-lg"
              style={{ accentColor: "#7800B0" }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

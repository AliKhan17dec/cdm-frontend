import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { useState } from "react";

type Props = {
  value: number | null;                 // max mileage (null = Any)
  onChange: (v: number | null) => void; // setter from parent
};

export default function Mileage({ value, onChange }: Props) {
  const [open, setOpen] = useState(false);

  // slider can't be null, so map null -> 0 for UI only
  const sliderValue = value ?? 0;

  return (
    <div className="border-b border-gray-200 pb-4">
      <button
        onClick={() => setOpen((open) => !open)}
        className="flex items-center justify-between w-full text-left"
      >
        <span className="font-medium text-black">Mileage</span>
        <ChevronDownIcon
          className={`h-5 w-5 text-black transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="mt-4 bg-white p-4 rounded-lg">
          <div className="mb-2 text-black text-lg font-normal flex items-center justify-between">
            <span>{value == null ? "Any" : `${sliderValue.toLocaleString()} mi`}</span>
            {value != null && (
              <button
                type="button"
                onClick={() => onChange(null)}
                className="text-sm text-[#7800B0] underline"
              >
                Clear
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            <input
              type="range"
              min={0}
              max={200000}
              step={5000}
              value={sliderValue}
              onChange={(e) => onChange(Number(e.target.value))}
              className="w-full accent-[#7800B0] h-2 rounded-lg"
              style={{ accentColor: "#7800B0" }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

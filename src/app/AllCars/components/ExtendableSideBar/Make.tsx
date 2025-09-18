"use client";

import { useState } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";

type MakeOption = { label: string; count: number };

const MAKES: MakeOption[] = [
  { label: "Acura", count: 1059 },
  { label: "Alfa Romeo", count: 160 },
  { label: "Aston Martin", count: 11 },
  { label: "Audi", count: 1310 },
  { label: "Bently", count: 160 }, // note: data says Bently
  { label: "BMW", count: 2660 },
  { label: "Buick", count: 437 },
  { label: "Cadillac", count: 942 },
  { label: "Chevrolet", count: 2359 },
  { label: "Chrysler", count: 1 },
  { label: "Dodge", count: 778 },
  { label: "Ferrari", count: 2 },
  { label: "Fisker", count: 7 },
  { label: "Ford", count: 2566 },
  { label: "Genesis", count: 142 },
  { label: "Honda", count: 142 },
];

type Props = {
  value: string[];                    // selected makes, e.g. ["Toyota","Ford"]
  onChange: (vals: string[]) => void; // setter from parent
};

export default function Make({ value, onChange }: Props) {
  const [open, setOpen] = useState<boolean>(false);

  const toggle = (label: string) => {
    if (value.includes(label)) {
      onChange(value.filter((v) => v !== label));
    } else {
      onChange([...value, label]);
    }
  };

  return (
    <div className="border-b border-gray-200 pb-4 bg-white">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center justify-between w-full text-left"
        type="button"
      >
        <span className="font-medium text-black text-lg">Make</span>
        <ChevronDownIcon
          className={`h-5 w-5 text-black transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="mt-2">
          {MAKES.map((option) => {
            const checked = value.includes(option.label);
            return (
              <label
                key={option.label}
                className="flex items-center cursor-pointer gap-3 mb-1.5 group select-none pl-0.5"
              >
                <span className="relative flex items-center justify-center w-6 h-6">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggle(option.label)}
                    className="peer appearance-none w-6 h-6 rounded-md border-2 border-gray-300 bg-white checked:bg-white checked:border-[#7800B0] focus:ring-0 transition-all"
                    aria-label={`Select ${option.label}`}
                  />
                  <svg
                    className="pointer-events-none absolute left-1 top-1 w-4 h-4 text-[#7800B0] opacity-0 peer-checked:opacity-100"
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
                <span className="text-[16px] font-normal text-black">
                  {option.label}{" "}
                  <span className="text-[15px] text-gray-600 font-normal">
                    ({option.count.toLocaleString()})
                  </span>
                </span>
              </label>
            );
          })}

          {value.length > 0 && (
            <button
              type="button"
              onClick={() => onChange([])}
              className="mt-2 text-sm text-[#7800B0] underline"
            >
              Clear
            </button>
          )}
        </div>
      )}
    </div>
  );
}

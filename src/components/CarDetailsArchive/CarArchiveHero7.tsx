"use client";
import React from "react";

// Types
type PriceDatum = {
  date: string;
  [key: string]: string | number;
};
type LineDef = {
  key: string;
  color: string;
};

const priceData: PriceDatum[] = [
  { date: 'Dec 24', '2025 Jetta': 26500, '2024 Jetta': 23000, 'CarGurus Index': 21500, '2023 Jetta': 20000, '2022 Jetta': 19500 },
  { date: 'Jan 25', '2025 Jetta': 26300, '2024 Jetta': 22900, 'CarGurus Index': 21300, '2023 Jetta': 19900, '2022 Jetta': 19450 },
  { date: 'Feb 25', '2025 Jetta': 26200, '2024 Jetta': 22850, 'CarGurus Index': 21250, '2023 Jetta': 19880, '2022 Jetta': 19400 },
  { date: 'Mar 25', '2025 Jetta': 26250, '2024 Jetta': 22920, 'CarGurus Index': 21310, '2023 Jetta': 19930, '2022 Jetta': 19500 },
  { date: 'Apr 25', '2025 Jetta': 26450, '2024 Jetta': 23100, 'CarGurus Index': 21400, '2023 Jetta': 20000, '2022 Jetta': 19600 },
  { date: 'May 25', '2025 Jetta': 26800, '2024 Jetta': 23200, 'CarGurus Index': 21550, '2023 Jetta': 20100, '2022 Jetta': 19700 }
];

const lineDefs: LineDef[] = [
  { key: "2025 Jetta", color: "#74A7F8" },
  { key: "2024 Jetta", color: "#F7A05A" },
  { key: "CarGurus Index", color: "#908EEC" },
  { key: "2023 Jetta", color: "#97F496" },
  { key: "2022 Jetta", color: "#484848" },
];

// Chart sizing
const SVG_WIDTH = 1040;
const SVG_HEIGHT = 470;
const MARGIN = { top: 30, right: 20, bottom: 65, left: 120 };

// Y axis bounds
const allPrices = priceData.flatMap(d =>
  lineDefs.map(l => d[l.key] as number)
);
const yMin = Math.floor((Math.min(...allPrices) - 500) / 500) * 500;
const yMax = Math.ceil((Math.max(...allPrices) + 500) / 500) * 500;

function getX(i: number): number {
  const n = priceData.length;
  return MARGIN.left + (i / (n - 1)) * (SVG_WIDTH - MARGIN.left - MARGIN.right);
}
function getY(val: number): number {
  return MARGIN.top + ((yMax - val) / (yMax - yMin)) * (SVG_HEIGHT - MARGIN.top - MARGIN.bottom);
}
function linePath(key: string): string {
  return priceData.map((d, i) => `${getX(i)},${getY(d[key] as number)}`).join(" ");
}

// ✅ Only this line is changed!
export default function CarArchiveHero7(): React.ReactElement {
  return (
    <section className="w-full flex flex-col items-center bg-white py-8 px-30">
      {/* Heading */}
      <h2 className="text-[36px] font-bold text-[#232323] mb-6 w-full ">
        2025 Volkswagen Jetta Pricing
      </h2>

      {/* Stat Badges */}
      <div className="flex flex-wrap gap-4 mb-7 w-full">
        <div className="bg-white border border-[#edeaf6] rounded-full px-8 py-2 text-[18px] text-[#232323] font-medium">
          Original MSRP <span className="text-[#a729dd] font-bold ml-1">$22,495 to $29,000</span>
        </div>
        <div className="bg-white border border-[#edeaf6] rounded-full px-8 py-2 text-[18px] text-[#232323] font-medium">
          AVERAGE PRICE ON CG <span className="text-[#a729dd] font-bold ml-1">$24,762</span>
        </div>
        <div className="bg-white border border-[#edeaf6] rounded-full px-8 py-2 text-[18px] text-[#232323] font-medium">
          Price range <span className="text-[#a729dd] font-bold ml-1">$23,327 to $24,876</span>
        </div>
        <div className="bg-white border border-[#edeaf6] rounded-full px-8 py-2 text-[18px] text-[#232323] font-medium">
          YoY price change <span className="text-[#a729dd] font-bold ml-1">$23,700 to $24,778</span>
        </div>
      </div>

      {/* Chart + Legend */}
      <div className="flex flex-row w-full items-center justify-center">
        {/* Chart */}
        <div className="bg-white " style={{ flex: "1 1 0", minWidth: 0 }}>
          <div className="w-full">
            <svg width={SVG_WIDTH} height={SVG_HEIGHT} className="block">
              {/* Y Axis grid lines and labels */}
              {Array.from({ length: 6 }).map((_, i) => {
                const yVal = yMin + ((yMax - yMin) / 5) * i;
                const y = getY(yVal);
                return (
                  <g key={yVal}>
                    <line
                      x1={MARGIN.left} x2={SVG_WIDTH - MARGIN.right}
                      y1={y} y2={y}
                      stroke="#ededed" strokeWidth={1.5}
                    />
                    <text
                      x={MARGIN.left - 18} y={y + 8}
                      textAnchor="end"
                      fontSize={24}
                      fill="#232323"
                      fontWeight={700}
                      style={{ fontFamily: "inherit" }}
                    >
                      ${yVal.toLocaleString()}
                    </text>
                  </g>
                );
              })}
              {/* Y axis label - moved left */}
              <text
                x={10}
                y={SVG_HEIGHT / 2}
                textAnchor="middle"
                fontSize={26}
                fill="#232323"
                fontWeight={700}
                style={{ fontFamily: "inherit" }}
                transform={`rotate(-90, 10, ${SVG_HEIGHT / 2})`}
              >
                Price (US $)
              </text>
              {/* X Axis labels */}
              {priceData.map((d, i) => (
                <text
                  key={d.date}
                  x={getX(i)}
                  y={SVG_HEIGHT - MARGIN.bottom + 44}
                  textAnchor="middle"
                  fontSize={22}
                  fill="#232323"
                  fontWeight={700}
                  style={{ fontFamily: "inherit" }}
                >
                  {d.date}
                </text>
              ))}
              {/* Only left and bottom border */}
              <line
                x1={MARGIN.left}
                y1={MARGIN.top}
                x2={MARGIN.left}
                y2={SVG_HEIGHT - MARGIN.bottom}
                stroke="#232323"
                strokeWidth={2.5}
              />
              <line
                x1={MARGIN.left}
                y1={SVG_HEIGHT - MARGIN.bottom}
                x2={SVG_WIDTH - MARGIN.right}
                y2={SVG_HEIGHT - MARGIN.bottom}
                stroke="#232323"
                strokeWidth={2.5}
              />
              {/* All lines */}
              {lineDefs.map(def => (
                <polyline
                  key={def.key}
                  fill="none"
                  stroke={def.color}
                  strokeWidth={def.key === "2025 Jetta" ? 4 : 4}
                  points={linePath(def.key)}
                  style={{ filter: def.key === "2025 Jetta" ? "drop-shadow(0 0 2px #74A7F8)" : "" }}
                />
              ))}
            </svg>
          </div>
        </div>
        {/* Legend */}
        <div
          className="flex flex-col bg-white rounded-[48px] ml-0 border border-[#ededed] shadow-[0_1px_8px_0_rgba(10,10,40,0.04)] justify-between"
          style={{
            minWidth: "220px",
            height: `${SVG_HEIGHT - 45}px`,
            padding: "42px 0",
            alignItems: "center",
          }}
        >
          {lineDefs.map((item, i) => (
            <React.Fragment key={item.key}>
              <div className="flex flex-col items-center gap-2 w-full px-5">
                <span className="inline-block w-[150px] h-10 rounded-[16px]" style={{ background: item.color }}></span>
                <span className="text-[18px] font-normal text-[#232323] text-center">{item.key}</span>
              </div>
              {i !== lineDefs.length - 1 && (
                <div className="w-[80%] mx-auto border-t border-[#ededed] my-3"></div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}

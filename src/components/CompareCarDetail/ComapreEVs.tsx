import React from "react";

interface FeatureRow {
  label: string;
  values: string[];
  isHeader?: boolean;
  isLastRow?: boolean;
}

interface FeatureGroup {
  group: string;
  rows: FeatureRow[];
}

const featuresData: FeatureGroup[] = [
  {
    group: "Engine",
    rows: [
      { label: "Engine", values: ["1.5L 158 hp I4", "2.5L 225 hp I4 Hybrid"], isHeader: true },
      { label: "Drive Train", values: ["FWD", "FWD"] },
      { label: "Seating Capacity", values: ["5", "5"] },
      { label: "EV Battery Capacity", values: ["---", "101 kWh"] },
      { label: "MPG City", values: ["29", "53"] },
      { label: "MPG Highway", values: ["39", "50"] },
      { label: "MPG City", values: ["29", "53"] },
    ],
  },
  {
    group: "Engine",
    rows: [
      { label: "Engine Name", values: ["1.5L 158 hp I4", "2.5L 225 hp I4 Hybrid"], isHeader: true },
      { label: "Drivetrain", values: ["FWD", "FWD"] },
    ],
  },
  {
    group: "Fuel Economy",
    rows: [
      { label: "EV Battery Capacity", values: ["---", "101 kWh"] },
      { label: "MPG City", values: ["29", "53"] },
      { label: "MPG Highway", values: ["39", "50"] },
    ],
  },
  {
    group: "Interior",
    rows: [{ label: "Seating Capacity", values: ["5", "5"] }],
  },
  {
    group: "Safety",
    rows: [
      { label: "Front Crash Overall", values: ["4", "5"] },
      { label: "Side Crash Overall", values: ["5", "5"] },
    ],
  },
  {
    group: "Dimensions & Capacity",
    rows: [
      { label: "Cargo Space", values: ["141 cu ft", "151 cu ft"] },
      { label: "Curb Weight", values: ["3012 lbs", "3450 lbs"] },
      { label: "Height", values: ["57.7 in", "58.9 in"] },
      { label: "Length", values: ["186.5 in", "193.5 in"] },
      { label: "Width", values: ["80.2 in", "72.4 in"] },
      { label: "Wheelbase", values: ["105.7 in", "111.2 in"] },
      { label: "Maximum Payload", values: ["893 lbs", "925 lbs"] },
      { label: "Number of doors", values: ["4", "4"], isLastRow: true },
    ],
  },
];

// Hardcoded group names and order to display
const hardcodedGroupOrder = [
  "Engine",
  "Fuel Economy",
  "Interior",
  "Safety",
  "Dimensions & Capacity",
];

export default function CompareEVS() {
  return (
    <div className="rounded-lg p-8 max-w-[1200px] mx-auto">
      <h2 className="text-lg font-semibold mb-6 text-black">Popular Features & Specs</h2>

      <div className="overflow-hidden rounded-2xl border border-gray-300">
        <table className="w-full border-collapse text-base">
          <tbody>
            {hardcodedGroupOrder.map((groupName, groupIndex) => {
              // Find group data by groupName
              const group = featuresData.find((g) => g.group === groupName);
              if (!group) return null; // Skip if not found

              return (
                <React.Fragment key={`${groupName}-${groupIndex}`}>
                  {/* Group Header Row */}
                  <tr className="bg-purple-100 ">
                    <td
                      colSpan={3}
                      className={`font-semibold py-3 px-6 text-black border-b border-purple-200 ${
                        groupIndex === 0 ? "rounded-tl-2xl rounded-tr-2xl" : ""
                      }`}
                    >
                      {groupName /* Hardcoded group name */}
                    </td>
                  </tr>

                  {/* Rows */}
                  {group.rows.map((row, rowIndex) => {
                    const isOdd = rowIndex % 2 === 1;
                    const isLastRow = row.isLastRow ?? false;
                    const isHeader = row.isHeader ?? false;

                    return (
                      <tr
                        key={`${row.label}-${rowIndex}`}
                        className={`${isOdd ? "bg-purple-50" : ""} ${
                          isLastRow ? "rounded-bl-2xl rounded-br-2xl" : ""
                        }`}
                      >
                        <td
                          className={`font-normal py-3 px-6 border border-purple-200 text-black ${
                            isLastRow ? "rounded-bl-2xl" : ""
                          }`}
                        >
                          {isHeader ? <strong>{row.label}</strong> : row.label}
                        </td>
                        {row.values.map((val, idx) => (
                          <td
                            key={idx}
                            className={`text-center py-3 px-8 border-t border-b border-purple-200 text-black ${
                              idx < row.values.length - 1 ? "border-l" : ""
                            } ${
                              isLastRow && idx === row.values.length - 1
                                ? "rounded-br-2xl"
                                : ""
                            }`}
                          >
                            {val}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

import { CheckCircle, Ban } from "lucide-react";

const pros = [
  "Fuel-efficient",
  "Fun to drive",
  "Spacious",
];

const cons = [
  "Frustrating controls",
  "No hybrid option",
  "All-wheel drive is not available",
];

export default function CarArchiveHero2() {
  return (
    <section className="w-full py-8 px-4 flex justify-center items-start bg-white">
      <div className="w-full max-w-7xl flex flex-col md:flex-row justify-between items-start">
        {/* Pros */}
        <div className="w-full md:w-1/2 flex flex-col">
          <h3 className="text-2xl font-semibold mb-4 text-black">Pros</h3>
          <div className="flex flex-row gap-8">
            {pros.map((item, idx) => (
              <div className="lg:flex items-center gap-2" key={idx}>
                <CheckCircle size={28} className="text-green-500" />
                <span className="text-base text-black">{item}</span>
              </div>
            ))}
          </div>
        </div>
        {/* Cons */}
        <div className="w-full md:w-1/2 flex flex-col  mt-8 md:mt-0">
          <h3 className="text-2xl font-semibold mb-4 text-black ">Cons</h3>
          <div className="flex flex-row gap-8">
            {cons.map((item, idx) => (
              <div className="lg:flex items-center gap-2" key={idx}>
                <Ban size={28} className="text-yellow-400" />
                <span className="text-base text-black">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

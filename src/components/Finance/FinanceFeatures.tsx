import React from "react";

type Feature = {
  logo: string;
  title: string;
  description: string;
};

type WhyChooseProps = {
  title?: string;
  features?: Feature[];
};

// ✅ Only 3 cards included
const defaultFeatures: Feature[] = [
  {
    logo: "/credit_card_04a426110b4385cbda30cbc6354ab630646c18a47a0f8b85efac487f2d0cb99a 1.svg",
    title: "Do the legwork from home",
    description:
      "Value your trade-in and even reserve a car, 100% online.",
  },
  {
    logo: "/fast_clock_e60257e62879832cc1f895f2cdb6b5db5835afa34e93602575ef18de9591bf7f 1.svg",
    title: "Save time by booking a test drive",
    description:
      "Book an appointment to test drive whenever works best for you.",
  },
  {
    logo: "/chart_5a13f17abd730a90a56627daa51b8c0d87abe27cfcbc556a98e0b99aa4620a03 1.svg",
    title: "Head to the dealer prepared",
    description:
      "Buy confidently with full vehicle history and pricing details ahead of time.",
  },
];

const FinanceFeatures: React.FC<WhyChooseProps> = ({
  // title = "Why do more online before going to the dealer?e",
  features = defaultFeatures,
}) => {
  return (
    <section className="flex max-w-full md:max-w-[1612px] mx-auto flex-col items-center gap-12 px-4 md:px-0 mt-40">
      <div className="flex w-full max-w-[1586px] flex-col items-center gap-11 px-2 rounded-lg">

        {/* Feature Cards Grid - Adjusted to 3 columns on large screens */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full px-4 md:px-8">
          {features.map(({ logo, title, description }) => (
            <div
              key={title}
              className="flex flex-col items-center text-center  p-6 rounded-lg  hover:bg-[#F5F1FF] transition-colors"
            >
              <img src={logo} alt={title} className="w-16 h-16 mb-4 object-contain" />
              <div className="text-[#282828] font-bold text-lg md:text-xl mb-2 font-['Helvetica_Now_Display']">
                {title}
              </div>
              <p className="text-[#555] text-sm md:text-base font-normal font-['Helvetica_Now_Display'] md:w-[300px]">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FinanceFeatures;

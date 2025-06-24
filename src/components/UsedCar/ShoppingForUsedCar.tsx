import React from "react";

type Card = {
  title: string;
  imgSrc: string;
};

interface ShoppingForUsedCarProps {
  cards: Card[];
  heading?: string;
  subheading1?: string; // "Know more, shop wisely"
  subheading2?: string; // "By Body Style"
}

export default function ShoppingForUsedCar({
  cards,
  heading = "Shopping for a Used Car?",
  subheading1 = "Know more, shop wisely",
  subheading2 = "By Body Style",
}: ShoppingForUsedCarProps) {
  return (
    <section className="flex max-w-full md:max-w-[1612px] mx-auto flex-col items-center gap-12 px-4 md:px-0">
      <div className="flex w-full max-w-[1586px] flex-col items-center gap-11 px-2">
        <div className="self-stretch text-[#282828] text-center font-['Helvetica_Now_Display'] text-2xl md:text-[32px] font-bold capitalize">
          {heading}
        </div>
        {subheading1 && (
          <div className="text-[#626262] text-[20px]">
            {subheading1}
          </div>
        )}
        {subheading2 && (
          <div className="text-[#282828] text-[32px] font-bold">
            {subheading2}
          </div>
        )}
        <div className="w-full px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full">
            {cards.map(({ title, imgSrc }) => (
              <div
                key={title}
                className="flex flex-col bg-[#FCFCFC] border border-[#EEEEEE] rounded-lg cursor-pointer hover:bg-[#7800B0] font-bold text-black hover:text-white transition-colors"
              >
                <div className="p-4 text-center font-['Helvetica_Now_Display'] text-lg md:text-xl">
                  {title}
                </div>
                <img
                  src={imgSrc}
                  alt={title}
                  className="w-full aspect-[4/3] object-contain rounded-t-lg"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

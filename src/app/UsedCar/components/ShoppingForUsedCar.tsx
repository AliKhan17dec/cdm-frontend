import React from "react";
import Image from "next/image"; 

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
    <section className="flex max-w-full md:max-w-[1612px] mx-auto flex-col items-center gap-12 px-4 md:px-0 mt-30">
      <div className="flex w-full max-w-[1586px] flex-col items-center gap-11 px-2">
        {heading && (
          <div className="self-stretch text-[#282828] text-center font-geist-mono text-[36px] md:text-[42px] font-bold capitalize">
            {heading}
            <div className="w-1/7 border-b-4 border-[#7800B0] mx-auto"></div>
          </div>
        )}
        {subheading1 && (
          <div className="text-[#626262] font-geist-mono text-[16px] md:text-[16px] font-normal">
            {subheading1}
          </div>
        )}
        {subheading2 && (
          <div className="text-[#282828] text-[26px] font-geist-mono font-bold">
            {subheading2}
          </div>
        )}
        
        <div className="w-full px-6 md:px-12 lg:px-32">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full">
            {cards.map(({ title, imgSrc }) => (
              <div
                key={title}
                className="flex flex-col border border-[#EEEEEE] rounded-lg cursor-pointer font-bold text-black hover:text-white transition-colors px-12 group"
              >
                <div className="group-hover:text-[#7800B0] py-4 text-center font-geist-mono text-lg md:text-xl text-black">
                  {title}
                </div>
                <Image
  src={imgSrc}
  alt={title}
  width={400} // Set an explicit width
  height={300} // Set an explicit height to match aspect [4/3]
  className="w-full aspect-[4/3] object-contain rounded-t-lg group-hover:scale-160 transform transition-transform duration-300 ease-in-out"
  style={{ height: "auto" }} // Optional: maintains responsiveness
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
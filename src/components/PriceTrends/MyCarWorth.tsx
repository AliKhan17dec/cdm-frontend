import Image from "next/image";

export default function MyCarWorth() {
  return (
    <section className="max-w-[1611px] mx-auto h-[765px] flex items-start justify-center px-6 relative pt-6 md:pt-10 lg:pt-16 overflow-visible">
      {/* The purple background container */}
      <div className="relative bg-[#EFE3F5] w-full lg:max-w-[1000px] h-[389px] rounded-lg flex flex-col justify-center items-center gap-6 px-8 py-12 text-center">
        {/* Text content */}
        <div className="flex flex-col items-center gap-5 z-10">
          <h2 className="text-[#282828] font-bold  text-[36px] md:text-[42px] capitalize">
            What’s my car worth?
          </h2>
          <p className="text-[#626262]  text-[16px] md:text-[20px] font-normal ">
            Get accurate pricing for any vehicle using <span className="text-[#7800B0] font-bold underline">Car Deal Market Place.</span>
          </p>
        </div>
      </div>

      {/* Car image overlapping left side */}
      <div className="absolute xs:top-[100px] left-0 top-[400px] sm:top-[300px] md:top-[300px] lg:top-[380px] xl:top-[180px] lg:w-[600px] w-[320px] h-auto pointer-events-none select-none">
        <Image
          src="/pricetrends/Group 12 (1).svg"
          alt="Car Image"
          width={600}
          height={600}
          priority
          style={{ objectFit: "contain" }}
        />
      </div>
    </section>
  );
}

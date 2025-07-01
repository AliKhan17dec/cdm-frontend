import Image from "next/image";
import { VscLinkExternal } from "react-icons/vsc";
import { FaLocationDot } from "react-icons/fa6";
import { IoMdCall } from "react-icons/io";
import type { CarListing } from "@/app/Data/CarData"; // Fix the path as needed

export default function CarDetailsSection({ car }: { car: CarListing }) {
  return (
    <div className=" md:mx-10 lg:mx-24 p-6 grid grid-cols-1 md:grid-cols-5  text-sm text-gray-800">
      {/* Left Section */}
      <div className="col-span-5 md:col-span-3 space-y-10">
        {/* Features */}
        <div>
          <h2 className="font-semibold text-2xl mb-6">Features</h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 gap-8 text-black text-[15px] font-semibold">
            {/* Mileage */}
            <div className="flex items-center gap-2">
              <Image
                src="/AllCars/icons/icon-total-mileage_40eabb5c87e87bc447dfc14f55bbd575bfdb10a978c61a1fb1fad87148f15721 1.png"
                alt="Mileage"
                width={40}
                height={40}
              />
              <span>
                <div>Mileage</div>
                <div>{car.mileage}</div>
              </span>
            </div>
            {/* Drivetrain */}
            <div className="flex items-center gap-2">
              <Image
                src="/AllCars/icons/icon-drivetrain_f0804c486a5d4f46774c035ebc48bfe4e09be5d96eaca300ba5dd49c45695531 1.png"
                alt="Drivetrain"
                width={50}
                height={50}
              />
              <span>
                <div>Drivetrain</div>
                <div>{car.drivetrain}</div>
              </span>
            </div>
            {/* Exterior Color */}
            <div className="flex items-center gap-2">
              <Image
                src="/AllCars/icons/icon-exterior-color_96d64c303267dc97432a987c99f59c5c07c5f4f97d71790738e3c0b72cb534c9 1.png"
                alt="Exterior color"
                width={40}
                height={40}
              />
              <span>
                <div>Exterior color</div>
                <div>{car.exteriorColor}</div>
              </span>
            </div>
            {/* Interior Color */}
            <div className="flex items-center gap-2">
              <Image
                src="/AllCars/icons/icon-interior-color_4cf9c7f3fdb85e34a8120d38cc38aa9f5c5ed930d542e09979003b0bb79e2483 1.png"
                alt="Interior color"
                width={40}
                height={40}
              />
              <span>
                <div>Interior color</div>
                <div>{car.interiorColor}</div>
              </span>
            </div>
            {/* MPG */}
            <div className="flex items-center gap-2">
              <Image
                src="/AllCars/icons/icon-mpg_47b900286e3916c35a0240c10739bc579fe182dbe3fd64fabeefe9d3071cbd73 1.png"
                alt="MPG"
                width={40}
                height={40}
              />
              <span>
                <div>MPG</div>
                <div>{car.mpg}</div>
              </span>
            </div>
            {/* Engine */}
            <div className="flex items-center gap-2">
              <Image
                src="/AllCars/icons/icon-engine_340b2adb88d16921896d3f1abbcea040c44f353cd3121297cbbb460336dcc3bf 1.png"
                alt="Engine"
                width={40}
                height={40}
              />
              <span>
                <div>Engine</div>
                <div>{car.engine}</div>
              </span>
            </div>
            {/* Fuel Type */}
            <div className="flex items-center gap-2">
              <Image
                src="/AllCars/icons/icon-fuel-type_670bab1e0b56aac2d6635a5cb353099061396d70dca9c904ed4d5cf16c704c58 1.png"
                alt="Fuel Type"
                width={40}
                height={40}
              />
              <span>
                <div>Fuel type</div>
                <div>{car.fuelType}</div>
              </span>
            </div>
            {/* Transmission */}
            <div className="flex items-center gap-2">
              <Image
                src="/AllCars/icons/icon-transmission_6d95c32965c640395c6e92981701da6de13a781ab863ce0c190e8a84fb2e5754 1.png"
                alt="Transmission"
                width={40}
                height={40}
              />
              <span>
                <div>Transmission</div>
                <div>{car.transmission}</div>
              </span>
            </div>
          </div>
        </div>

        {/* Overview */}
        <div>
          <h2 className="font-semibold text-2xl mb-6">Overview</h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 gap-4 text-black text-[15px] font-semibold">
            <span>
              <span className="text-[#7800B0]">Make:</span> {car.make}
            </span>
            <span>
              <span className="text-[#7800B0]">Interior color:</span>{" "}
              {car.interiorColor}
            </span>
            <span>
              <span className="text-[#7800B0]">Model:</span> {car.model}
            </span>
            <span>
              <span className="text-[#7800B0]">Mileage:</span> {car.mileage}
            </span>
            <span>
              <span className="text-[#7800B0]">Year:</span> {car.year}
            </span>
            <span>
              <span className="text-[#7800B0]">Condition:</span>{" "}
              {car.overview.condition}
            </span>
            <span>
              <span className="text-[#7800B0]">Trim:</span> {car.overview.trim}
            </span>
            <span>
              <span className="text-[#7800B0]">VIN:</span> {car.overview.vin}
            </span>
            <span>
              <span className="text-[#7800B0]">Body type:</span>{" "}
              {car.overview.bodyType}
            </span>
            <span>
              <span className="text-[#7800B0]">Stock number:</span>{" "}
              {car.overview.stockNumber}
            </span>
            <span>
              <span className="text-[#7800B0]">Exterior color:</span>{" "}
              {car.exteriorColor}
            </span>
          </div>
        </div>

        {/* Fuel Economy */}
        <div>
          <h2 className="font-semibold text-2xl mb-6">Fuel Economy</h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 gap-4 text-black text-[15px] font-semibold">
            <span>
              <span className="text-[#7800B0]">Fuel tank size:</span>{" "}
              {car.fuelEconomy.tankSize}
            </span>
            <span>
              <span className="text-[#7800B0]">Highway gas mileage:</span>{" "}
              {car.fuelEconomy.highway}
            </span>
            <span>
              <span className="text-[#7800B0]">Combined gas mileage:</span>{" "}
              {car.fuelEconomy.combined}
            </span>
            <span>
              <span className="text-[#7800B0]">Fuel type:</span> {car.fuelType}
            </span>
            <span>
              <span className="text-[#7800B0]">City gas mileage:</span>{" "}
              {car.fuelEconomy.city}
            </span>
          </div>
        </div>

        {/* Performance */}
        <div>
          <h2 className="font-semibold text-2xl mb-6">Performance</h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 gap-4 text-black text-[15px] font-semibold">
            <span>
              <span className="text-[#7800B0]">Transmission:</span>{" "}
              {car.transmission}
            </span>
            <span>
              <span className="text-[#7800B0]">Engine:</span> {car.engine}
            </span>
            <span>
              <span className="text-[#7800B0]">Drivetrain:</span>{" "}
              {car.drivetrain}
            </span>
            <span>
              <span className="text-[#7800B0]">Horsepower:</span>{" "}
              {car.horsepower}
            </span>
          </div>
        </div>

        {/* Safety */}
        <div>
          <h2 className="font-semibold text-2xl mb-6">Safety</h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 gap-4 text-[#7800B0] text-[20px] font-semibold">
            <span>
              <span className="text-black text-[15px]">
                NHTSA overall safety rating:
              </span>
              ★★★★★
            </span>
            <span>
              <span className="text-black text-[15px]">
                NHTSA side crash rating:
              </span>
              ★★★★★
            </span>
            <span>
              <span className="text-black text-[15px]">
                NHTSA frontal crash rating:
              </span>
              ★★★★★
            </span>
            <span>
              <span className="text-black text-[15px]">
                NHTSA rollover rating:
              </span>
              ★★★★★
            </span>
            {/* Dynamic Safety Items */}
            {car.safety.map((item, idx) => (
              <span key={idx} className="text-black text-[15px]">
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Measurement */}
        <div>
          <h2 className="font-semibold text-2xl mb-6">Measurements</h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 gap-4 text-black text-[15px] font-semibold">
            <span>
              <span className="text-[#7800B0] text-[15px]">Doors:</span>
              {car.measurements.doors}
            </span>
            <span>
              <span className="text-[#7800B0] text-[15px]">Back legroom:</span>
              {car.measurements.backLegroom}
            </span>
            <span>
              <span className="text-[#7800B0] text-[15px]">Front legroom:</span>
              {car.measurements.frontLegroom}
            </span>
            <span>
              <span className="text-[#7800B0] text-[15px]">Cargo volume:</span>
              {car.measurements.cargoVolume}
            </span>
          </div>
        </div>

        {/* Options */}
        <div>
          <h2 className="font-semibold text-2xl mb-6">Options</h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 gap-4 text-[#7800B0] text-[20px] font-semibold">
            {car.options.map((item, idx) => (
              <span key={idx} className="text-black text-[15px]">
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* How It Works */}

        <div className="mt-12 space-y-8">
          <h2 className="font-semibold text-2xl">
            Ready To Buy? Here’s How It Works.
          </h2>

          <div className="space-y-6">
            {/* Step 1 */}
            <div className="flex items-start gap-4">
              <Image
                src="/AllCars/icons/la_donate.png" // 🟣 Replace with your image path
                alt="Deal Icon"
                width={36}
                height={36}
              />
              <div className="text-sm sm:text-[15px]">
                <p className="font-semibold">
                  1. Build your deal{" "}
                  <a href="#" className="text-[#7800B0] underline">
                    Start now
                  </a>
                </p>
                <p className="text-black">
                  Find financing options, value your trade-in, and choose
                  service and protection plans.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex items-start gap-4">
              <Image
                src="/AllCars/icons/prime_car.png" // 🚗 Replace with your image path
                alt="Car Icon"
                width={36}
                height={36}
              />
              <div className="text-sm sm:text-[15px]">
                <p className="font-semibold">2. Reserve your car</p>
                <p className="text-black">
                  Confirm your reservation with a refundable deposit.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex items-start gap-4">
              <Image
                src="/AllCars/icons/uiw_date.png" // 🗓️ Replace with your image path
                alt="Calendar Icon"
                width={36}
                height={36}
              />
              <div className="text-sm sm:text-[15px]">
                <p className="font-semibold">3. Choose a pick up time</p>
                <p className="text-black">
                  Schedule a time to get your new car at the dealership.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* History */}
        <div className="mt-12">
          <h2 className="font-semibold text-2xl mb-6">History</h2>
          <div className="space-y-4 max-w-[400px]">
            {/* Clean title */}
            <div className="flex items-center gap-3 p-2 px-5 bg-[#EFE3F5] rounded-3xl">
              <Image
                src="/AllCars/icons/Group (1).png" // ✅ place this in /public/images/
                alt="Check Icon"
                width={34}
                height={34}
                className="w-8 h-8"
              />
              <div className="text-[15px]">
                <div className="text-black font-semibold">Clean title</div>
                <div className="text-sm text-gray-600">No issues reported.</div>
              </div>
            </div>

            {/* 0 accidents */}
            <div className="flex items-center gap-3 p-2 px-5 bg-[#EFE3F5] rounded-3xl">
              <Image
                src="/AllCars/icons/Group (1).png"
                alt="Check Icon"
                width={34}
                height={34}
                className="w-8 h-8"
              />
              <div className="text-[15px]">
                <div className="text-black font-semibold">
                  0 accidents reported
                </div>
                <div className="text-sm text-gray-600">
                  No accidents or damage reported.
                </div>
              </div>
            </div>

            {/* 2 previous owners */}
            <div className="flex items-center gap-3 p-2 px-5 bg-[#EFE3F5] rounded-3xl">
              <Image
                src="/AllCars/icons/ic_twotone-sync-problem.png"
                alt="Owner Icon"
                width={34}
                height={34}
                className="w-8 h-8"
              />
              <div className="text-[15px]">
                <div className="text-black font-semibold">
                  2 previous owners
                </div>
                <div className="text-sm text-gray-600">
                  Vehicle has 2 previous owners.
                </div>
              </div>
            </div>
          </div>

          <p className="mt-4 text-sm text-black">
            <div className="flex items-center">
              <div className="font-semibold">
                Save 20% on the full AutoCheck vehicle history report.{" "}
              </div>
              <div>
                <VscLinkExternal className="text-[#7800B0]" />
              </div>
            </div>
            <div className="flex items-center">
              <div className="font-semibold">Check for open recalls</div>
              <div>
                <VscLinkExternal className="text-[#7800B0]" />
              </div>
            </div>
          </p>
        </div>

        {/* Pricing */}

        <div className="max-w-5xl mx-auto mt-12 px-4">
          <h2 className="font-semibold text-2xl mb-4">Pricing</h2>

          {/* Price and Label */}
          <div className="relative w-full h-44">
            {/* Horizontal bar */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 bg-black h-1.5 w-11/12 rounded-full"></div>

            {/* Price marker with "Great Deal" label */}
            <div className="absolute left-[25%] bottom-1/2 -translate-x-1/2 flex flex-col items-center">
              <div className="text-[#7800B0] font-bold text-2xl">
                {car.price}
              </div>
              <div className="flex items-center text-green-600 font-semibold text-sm mt-1">
                <svg
                  className="w-4 h-4 text-green-600 mr-1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span>Great Deal</span>
              </div>
              <div className="bg-black w-[2px] h-4 my-0.5"></div>
              <div className="h-3 w-3 bg-black rounded-full"></div>
            </div>

            {/* Average market price marker */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 flex flex-col items-center">
              <div className="h-3 w-3 bg-black rounded-full"></div>
              <div className="bg-black w-[2px] h-4 my-0.5"></div>
              <div className="font-bold">$19,547</div>
              <div className="text-sm text-gray-600 mt-1">
                Avg. market price (IMV)
              </div>
            </div>
          </div>

          {/* Market Price Note */}
          <p className="text-sm mb-6">
            <span className="text-[#7800B0] font-semibold">
              This car is $1,552 below market price.
            </span>{" "}
            We compared this car with similar 2018 Honda CR-V based on price,
            mileage, features, condition, dealer reputation, and other factors.
          </p>

          {/* Extra Tags */}
          <div className="space-y-6">
            {/* Selling Slowly */}
            <div className="flex items-start gap-4">
              <Image
                src="/AllCars/icons/ri_slow-down-fill.png"
                alt="Slow"
                width={34}
                height={34}
              />
              <div>
                <div className="font-semibold text-sm text-black">
                  Selling slowly
                </div>
                <p className="text-sm text-gray-600">
                  On the market longer than average. There may be flexibility on
                  price.
                </p>
              </div>
            </div>

            {/* No price changes */}
            <div className="flex items-start gap-4">
              <Image
                src="/AllCars/icons/solar_tag-price-linear.png"
                alt="Price tag"
                width={34}
                height={34}
              />
              <div>
                <div className="font-semibold text-sm text-black">
                  No price changes
                </div>
              </div>
            </div>

            {/* Days at Dealership */}
            <div className="flex items-start gap-4">
              <Image
                src="/AllCars/icons/uiw_date.png"
                alt="Calendar"
                width={34}
                height={34}
              />
              <div>
                <div className="font-semibold text-sm text-black">
                  100 days at this dealership
                </div>
                <p className="text-sm text-gray-600">
                  100 days on CarGurus · 9 saves
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Estimated Financing */}

        <div className=" mx-auto mt-12 space-y-8">
          <h2 className="font-semibold text-2xl mb-6">Estimate Financing</h2>

          <div className="bg-[#EFE3F5] rounded-xl p-8  text-center">
            <p className="text-black font-semibold text-xl">
              Your estimated payment is
            </p>
            <div className="flex items-baseline justify-center">
              <div className="text-7xl font-bold mt-2">$0</div>
              <p className="text-sm text-black font-medium">/mo est</p>
            </div>
            <p className="text-md font-semibold text-black mt-2">
              18.44% Dealer APR
            </p>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1 font-semibold text-lg">
              <span>Down payment</span>
              <span className="text-[20px] border-2 border-black rounded-full px-8 py-0.5">
                0%
              </span>
            </div>
            <div className="bg-[#EBEBEB] rounded-full px-4 py-3 text-sm text-gray-500 font-semibold">
              $0
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-2">Credit Score</h3>
            <div className="flex flex-wrap gap-4 md:gap-12">
              <button className="bg-[#7800B0] text-white text-sm px-5 py-1 md:px-12 md:py-3 rounded-full font-normal">
                Rebuilding <br /> &lt;640
              </button>
              <button className="bg-[#EBEBEB] text-gray-800 text-sm px-5 py-1 md:px-12 md:py-3 rounded-full font-normal">
                Fair <br /> 641-699
              </button>
              <button className="bg-[#EBEBEB] text-gray-800 text-sm px-5 py-1 md:px-12 md:py-3 rounded-full font-normal">
                Good <br /> 700-749
              </button>
              <button className="bg-[#EBEBEB] text-gray-800 text-sm px-5 py-1 md:px-12 md:py-3 rounded-full font-normal">
                Excellent <br /> 750-850
              </button>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-sm mb-2">Loan Term</h3>
            <div className="flex flex-wrap gap-4 md:gap-12">
              <button className="bg-[#7800B0] text-white text-sm px-5 py-1  md:px-14 md:py-3 rounded-full font-normal">
                36 mo
              </button>
              <button className="bg-[#EBEBEB] text-gray-800 text-sm px-8 py-2  md:px-14 md:py-3 rounded-full font-normal">
                48 mo
              </button>
              <button className="bg-[#EBEBEB] text-gray-800 text-sm px-8 py-2  md:px-14 md:py-3 rounded-full font-normal">
                60 mo
              </button>
              <button className="bg-[#EBEBEB] text-gray-800 text-sm px-8 py-2  md:px-14 md:py-3 rounded-full font-normal">
                72 mo
              </button>
            </div>
          </div>

          <p className="text-sm text-black font-bold">
            Sound good? Start your purchase to complete paperwork online before
            heading to the dealership.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <button className="bg-[#7800B0] hover:bg-[#5e0093] text-white text-sm font-semibold px-6 py-2 rounded-full">
              Check Availability
            </button>
            <button className="border-2 border-[#7800B0] text-[#7800B0] text-sm font-semibold px-6 py-2 rounded-full">
              See finance & trade-in options
            </button>
          </div>

          <p className="text-sm text-[#626262] text-start mt-6">
            Estimated payments are for informational purposes only, and do not
            represent a financing offer or guarantee of credit from the seller.
          </p>
        </div>

        {/* Dealer Info Section */}
        <div className="mt-16 text-sm text-black">
          <h2 className="font-semibold text-2xl mb-6">Dealer</h2>

          <div className="">
            <div className="flex items-center gap-4">
              <Image
                src="/AllCars/icons/Frame 705.png" // Replace with actual dealer badge image
                alt="Dealer Logo"
                width={170}
                height={170}
                className="object-contain"
              />
              <div className="border-l-1 border-gray-300 px-7">
                <h3 className="font-semibold text-[18px] mb-1">
                  5 Towns Drive
                </h3>
                <p className="text-green-600 text-[15px] font-semibold mb-5">
                  Open <span className="text-black">· Closes at 7:00 PM</span>
                </p>

                <p className="text-[16px] font-medium mt-1 flex items-center gap-1 mb-3 underline">
                  <IoMdCall size={25} className="text-[#7800B0]" />
                  <a
                    href="tel:+15168714408"
                    className="text-[#7800B0] font-semibold"
                  >
                    (516) 871-4408
                  </a>
                </p>

                <p className="text-[16px] font-medium flex items-center gap-1 underline mb-5">
                  <FaLocationDot size={22} className="text-[#7800B0]" />
                  <a
                    href="https://maps.google.com/?q=670+Burnside+Ave,+Inwood,+NY+11096"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#7800B0] font-semibold"
                  >
                    670 Burnside Ave, Inwood, NY 11096
                  </a>
                </p>

                <div className="space-y-4 mt-2">
                  <a
                    href="#"
                    className="flex items-center gap-1 text-[#7800B0] underline text-[15px] font-semibold"
                  >
                    View inventory{" "}
                    <VscLinkExternal className="text-[#7800B0]" />
                  </a>
                  <a
                    href="#"
                    className="flex items-center gap-1 text-[#7800B0] underline text-[15px] font-semibold"
                  >
                    Dealer website{" "}
                    <VscLinkExternal className="text-[#7800B0]" />
                  </a>
                </div>
              </div>
            </div>

            {/* Reviews */}
            <div className="pt-4 flex items-center justify-between">
              <h3 className="font-semibold text-2xl mb-2">Dealer Reviews</h3>
              <div className="flex items-center gap-2 text-[#7800B0]">
                <span className="text-lg font-bold">★</span>
                <span className="text-[20px]  font-semibold text-black">
                  3.5
                </span>
                <a
                  href="#"
                  className="text-[15px] font-semibold text-[#7800B0] underline"
                >
                  (17 reviews)
                </a>
              </div>
            </div>

            {/* Description */}
            <div className="pt-12 space-y-1">
              <h3 className="font-semibold text-2xl mb-6">
                Dealer’s Description
              </h3>
              <p className="text-[#7800B0] text-[18px] font-semibold">
                Additional Information
              </p>
              <p className="text-[15px] text-gray-800">
                4 Cylinder Engine,ABS,4-Wheel Disc Brakes,A/C,A/T,Adaptive
                Cruise Control,Adjustable Steering Wheel,Security System,All
                Wheel Drive,Aluminum Wheels,AM/FM Stereo,Automatic
                Headlights,Auxiliary Audio Input,Back-Up Camera,Blind Spot
                Monitor,Brake Assist,Bucket Seats,Cargo Shade,Child Safety
                Locks,Climate...
              </p>
              <button className="mt-2 text-sm text-white bg-[#7800B0] font-semibold border border-[#7800B0] px-8 py-2 rounded-full hover:text-[#7800B0] hover:bg-transparent">
                Show full description
              </button>
            </div>

            {/* Disclaimer */}
            <div className="pt-12  space-y-1">
              <h3 className="font-semibold text-2xl mb-6">
                Dealer’s Disclaimer
              </h3>
              <p className="text-[13px] text-gray-800">
                The advertised prices are cash prices that do not require
                financing and trade in.
              </p>
              <p className="text-[#7800B0] text-[20px] font-semibold">
                Additional Information
              </p>
              <button className="mt-2 text-sm text-[#7800B0] bg-transparent font-semibold border border-[#7800B0] px-8 py-2 rounded-full hover:text-white hover:bg-[#7800B0]">
                Show all reviews
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Section - Placeholder Image */}
      <div className="col-span-5 md:col-span-2 flex justify-center max-md:mt-10 ">
        <div className="bg-gray-100 w-full h-[600px] flex justify-center items-center rounded-xl">
          <span className="text-gray-400 text-xl font-bold">AD</span>
        </div>
      </div>
    </div>
  );
}

import Image from "next/image"

export default function ArticlesAdvice() {
  return (
    <div className="bg-[#f3e9f7]  py-12 px-4 ">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-[#333333] mb-2">Articles & Advice</h2>
        <p className="text-center text-gray-600 mb-10">Discover our library of in-depth articles and valuable advice</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* First row - larger cards */}
          <div className="overflow-hidden">
            <div className="h-90 relative">
              <Image
                src="/tipsandadvice/Rectangle 22.svg"
                alt="Orange sports car on a road with mountains in background"
                fill
                className="object-cover rounded-2xl"
              />
            </div>
            <div className="p-4">
              <h3 className="font-bold text-lg mb-1 text-black">The Best Sports Cars Under $30k to Buy in 2025</h3>
              <p className="text-sm text-gray-600 mb-2">by Craig Fitzgerald</p>
              <p className="text-sm text-black">
                You can buy some great sports cars with less than $30,000 to spend.
              </p>
            </div>
          </div>

          <div className="overflow-hidden">
            <div className="h-90 relative">
              <Image
                src="/tipsandadvice/Rectangle 23.svg"
                alt="Silver SUV on a mountain road"
                fill
                className="object-cover rounded-2xl"
              />
            </div>
            <div className="p-4">
              <h3 className="font-bold text-lg mb-1 text-black">The Best Used SUVs Under $20,000 in 2025</h3>
              <p className="text-sm text-gray-600 mb-2">by Craig Fitzgerald</p>
              <p className="text-sm text-black">
                These days you won&apos;t find a mainstream manufacturer without at least one SUV in its lineup.
              </p>
            </div>
          </div>
        </div>

        {/* Second row - smaller cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className=" overflow-hidden">
            <div className="h-48 relative">
              <Image
                src="/tipsandadvice/Rectangle 23.svg"
                alt="Silver sedan car"
                fill
                className="object-cover rounded-2xl"
              />
            </div>
            <div className="p-4">
              <h3 className="font-bold text-sm mb-1 text-black">Saturn Cars: Why Did GM&apos;s Different Kind of Car Company Fail?</h3>
              <p className="text-xs text-gray-600 mb-2">by Chris Terry</p>
              <p className="text-xs text-black">
                Saturn was a revolutionary car brand with ground-breaking ideas. So, what happened and why did it
                ultimately fail?
              </p>
            </div>
          </div>

          <div className="overflow-hidden">
            <div className="h-48 relative">
              <Image
                src="/tipsandadvice/Rectangle 24.svg"
                alt="White SUV in a forest setting"
                fill
                className="object-cover rounded-2xl"
              />
            </div>
            <div className="p-4">
              <h3 className="font-bold text-black text-sm mb-1">The Best Used SUVs of 2025</h3>
              <p className="text-xs text-gray-600 mb-2">by Cherise Threewitt</p>
              <p className="text-xs text-black">
                Finding the right used SUV can be daunting, which is why we&apos;ve gathered a comprehensive list featuring
                well-rounded family...
              </p>
            </div>
          </div>

          <div className="overflow-hidden">
            <div className="h-48 relative">
              <Image
                src="/tipsandadvice/Rectangle 25.svg"
                alt="White compact car"
                fill
                className="object-cover rounded-2xl"
              />
            </div>
            <div className="p-4">
              <h3 className="font-bold text-sm mb-1 text-black">The Best (and Cheapest) Small Cars to Buy in 2025</h3>
              <p className="text-xs text-gray-600 mb-2">by Chris Teague</p>
              <p className="text-xs text-black">
                Cars seem to be getting bigger and more expensive, but there are still plenty of cheap small cars
                available.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

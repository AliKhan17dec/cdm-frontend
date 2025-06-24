"use client"

import { useState, useEffect, type ChangeEvent } from "react"
import Link from "next/link"

export default function FinanceCalculator() {
  const [vehiclePrice, setVehiclePrice] = useState(500)
  const [downPayment, setDownPayment] = useState("0")
  const [downPaymentPercent, setDownPaymentPercent] = useState("0%")
  const [creditScore, setCreditScore] = useState("rebuilding")
  const [loanTerm, setLoanTerm] = useState(36)
  const [estimatedPayment, setEstimatedPayment] = useState(0)
  const [sliderPosition, setSliderPosition] = useState(0)

  // Calculate payment whenever inputs change
  useEffect(() => {
    // This is a simplified calculation for demo purposes
    calculatePayment()

    // Calculate slider position (0-100%)
    const minPrice = 500
    const maxPrice = 50000
    const position = ((vehiclePrice - minPrice) / (maxPrice - minPrice)) * 100
    setSliderPosition(position)
  }, [vehiclePrice, downPayment, creditScore, loanTerm])

  const calculatePayment = () => {
    // Simple placeholder calculation
    const downPaymentValue = Number.parseFloat(downPayment) || 0
    setEstimatedPayment(0) // Set to 0 for demo purposes
  }

  const handleDownPaymentChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setDownPayment(value)
    const percent = vehiclePrice > 0 ? Math.round(((Number.parseFloat(value) || 0) / vehiclePrice) * 100) : 0
    setDownPaymentPercent(`${percent}%`)
  }

  const handleSliderChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value)
    setVehiclePrice(value)
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center text-black">Finance In Advance</h1>
      <div className="flex justify-center mt-2 mb-10">
        <div className="w-16 h-1 bg-[#7800B0]"></div>
      </div>

      <div className="relative mt-16 mb-10">
        {/* Connecting line */}
        <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200"></div>

        {/* Steps */}
        <div className="grid grid-cols-3 relative">
          {/* Step 1 */}
          <div className="flex flex-col items-center relative z-10">
            <div className="w-12 h-12 rounded-full bg-[#7800B0] flex items-center justify-center text-white font-medium">
              01
            </div>
            <p className="mt-4 text-center text-[#7800B0] font-medium">Estimate your payment</p>
          </div>

          {/* Step 2 - Centered */}
          <div className="flex flex-col items-center relative z-10 justify-self-center">
            <div className="w-12 h-12 rounded-full bg-[#7800B0] flex items-center justify-center text-white font-medium">
              02
            </div>
            <p className="mt-4 text-center text-[#7800B0] font-medium">Get pre-qualified</p>
          </div>

          {/* Step 3 */}
          <div className="flex flex-col items-center relative z-10 justify-self-end">
            <div className="w-12 h-12 rounded-full bg-[#7800B0] flex items-center justify-center text-white font-medium">
              03
            </div>
            <p className="mt-4 text-center text-[#7800B0] font-medium">Shop with real, personalized rates</p>
          </div>
        </div>
      </div>
      {/* Main Calculator */}
      <div className="bg-[#EFE3F5] rounded-xl p-6 md:p-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column - Inputs */}
          <div className="flex-1">
            {/* Vehicle Price */}
            <div className="mb-6">
              <div className="flex justify-between mb-2">
                <label className="text-black font-bold">Vehicle Price</label>
                <div className="bg-white text-black rounded-full px-4 py-1 border border-gray-300">${vehiclePrice}</div>
              </div>
              <div className="relative pt-1">
                {/* Custom Slider */}
                <div className="relative">
                  <div className="w-full h-2 bg-gray-200 rounded-full">
                    <div
                      className="absolute h-2 bg-[#7800B0] rounded-full"
                      style={{ width: `${sliderPosition}%` }}
                    ></div>
                  </div>
                  <input
                    type="range"
                    min="500"
                    max="50000"
                    step="100"
                    value={vehiclePrice}
                    onChange={handleSliderChange}
                    className="absolute top-0 w-full h-2 opacity-0 cursor-pointer"
                  />
                  <div
                    className="absolute left-0 -top-1 h-4 w-4 bg-purple-700 rounded-full"
                    style={{ left: `${sliderPosition}%`, transform: "translateX(-50%)" }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-gray-600 mt-3">
                  <span>$500</span>
                  <span>$50000+</span>
                </div>
              </div>
            </div>

            {/* Down Payment */}
            <div className="mb-6">
              <div className="flex justify-between mb-2">
                <label className="text-black font-bold">Down payment</label>
                <div className="bg-white text-black rounded-full px-4 py-1 border border-gray-300">{downPaymentPercent}</div>
              </div>
              {/* Custom Input */}
              <div className="relative">
                <input
                  type="text"
                  value={downPayment}
                  onChange={handleDownPaymentChange}
                  className="w-full text-black bg-white px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="$0"
                />
              </div>
            </div>

            {/* Credit Score */}
            <div className="mb-6">
              <label className="text-black font-bold block mb-2">Credit Score</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {/* Custom Buttons */}
                <button
                  className={`py-2 px-4 rounded-full text-center text-sm transition-colors duration-200 ${
                    creditScore === "rebuilding"
                      ? "bg-[#7800B0] text-white"
                      : "bg-white text-gray-700 hover:bg-gray-100"
                  }`}
                  onClick={() => setCreditScore("rebuilding")}
                >
                  Rebuilding
                  <br />
                  &lt;640
                </button>
                <button
                  className={`py-2 px-4 rounded-full text-center text-sm transition-colors duration-200 ${
                    creditScore === "fair" ? "bg-[#7800B0] text-white" : "bg-white text-gray-700 hover:bg-gray-100"
                  }`}
                  onClick={() => setCreditScore("fair")}
                >
                  Fair
                  <br />
                  641-699
                </button>
                <button
                  className={`py-2 px-4 rounded-full text-center text-sm transition-colors duration-200 ${
                    creditScore === "good" ? "bg-[#7800B0] text-white" : "bg-white text-gray-700 hover:bg-gray-100"
                  }`}
                  onClick={() => setCreditScore("good")}
                >
                  Good
                  <br />
                  700-749
                </button>
                <button
                  className={`py-2 px-4 rounded-full text-center text-sm transition-colors duration-200 ${
                    creditScore === "excellent"
                      ? "bg-[#7800B0] text-white"
                      : "bg-white text-gray-700 hover:bg-gray-100"
                  }`}
                  onClick={() => setCreditScore("excellent")}
                >
                  Excellent
                  <br />
                  750-850
                </button>
              </div>
            </div>

            {/* Loan Term */}
            <div className="mb-6">
              <label className="text-black font-bold block mb-2">Loan Term</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                <button
                  className={`py-2 px-4 rounded-full text-center transition-colors duration-200 ${
                    loanTerm === 36 ? "bg-[#7800B0] text-white" : "bg-white text-gray-700 hover:bg-gray-100"
                  }`}
                  onClick={() => setLoanTerm(36)}
                >
                  36 mo
                </button>
                <button
                  className={`py-2 px-4 rounded-full text-center transition-colors duration-200 ${
                    loanTerm === 48 ? "bg-[#7800B0] text-white" : "bg-white text-gray-700 hover:bg-gray-100"
                  }`}
                  onClick={() => setLoanTerm(48)}
                >
                  48 mo
                </button>
                <button
                  className={`py-2 px-4 rounded-full text-center transition-colors duration-200 ${
                    loanTerm === 60 ? "bg-[#7800B0] text-white" : "bg-white text-gray-700 hover:bg-gray-100"
                  }`}
                  onClick={() => setLoanTerm(60)}
                >
                  60 mo
                </button>
                <button
                  className={`py-2 px-4 rounded-full text-center transition-colors duration-200 ${
                    loanTerm === 72 ? "bg-[#7800B0] text-white" : "bg-white text-gray-700 hover:bg-gray-100"
                  }`}
                  onClick={() => setLoanTerm(72)}
                >
                  72 mo
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Results */}
          <div className="flex-1 bg-white rounded-lg p-6 flex flex-col items-center justify-center">
            <h3 className="text-xl font-medium mb-6 text-black">Your estimated payment is</h3>

            <div className="text-6xl font-bold mb-4 flex items-start text-black">
              <span className="text-5xl text-black">$</span>0
              <div className="flex flex-col items-start ml-1 text-black">
                <span className="text-xl text-black">/mo*</span>
              </div>
            </div>

            <p className="text-center mb-6 text-sm text-black">
              Sound good? Submit a pre-qualification request now to get your personalized rates.
            </p>

            {/* Custom Button */}
            <button className="bg-[#7800B0] hover:bg-purple-800 text-white rounded-full px-6 py-2 mb-4 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50">
              Get pre-qualified
            </button>

            <div className="text-sm text-black">
              Already pre-qualified?{" "}
              <Link href="#" className="text-[#7800B0] font-medium hover:underline">
                Retrieve your offer.
              </Link>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="text-xs text-center text-black mt-6">
          Estimated payments are for informational purposes only and may or may not account for financing
          pre-qualifications, acquisition fees, destination charges, tax, title, and other fees and incentives or
          represent a financing offer or guarantee of credit from the seller.
        </p>
      </div>
    </div>
  )
}

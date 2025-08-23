"use client";

import type React from "react";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { registerDealer } from "@/lib/api";
import { FaUser, FaEye, FaEyeSlash } from "react-icons/fa";
import { signIn } from "next-auth/react";

export default function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    repeatPassword: "",
  });
  const [error, setError] = useState<string>("");

  const router = useRouter();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(""); // Clear previous error

    const { name, email, password, repeatPassword } = formData;

    // Validate fields
    if (!name || !email || !password || !repeatPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (password !== repeatPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!agreed) {
      setError("You must agree to the terms of service.");
      return;
    }

    try {
      await registerDealer({
        name: name.trim(),
        email: email.trim(),
        password,
      });
      // On success
      router.replace("/Auth/login");
    } catch (err: any) {
      // Display the actual error from backend
      const message = err?.message || "An error occurred during registration.";
      setError(message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-xl p-8">
        <h1 className="text-2xl font-semibold text-gray-800 text-center mb-8 tracking-wide">
          Register as Dealer
        </h1>

        {/* Display error if exists */}
        {error && (
          <p className="text-red-500 text-center mb-4 text-sm font-medium">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div className="relative">
            <input
              type="text"
              name="name"
              placeholder="Your name"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full h-12 px-4 pr-12 bg-gray-50 border-0 rounded-md text-gray-700 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
            />
            <FaUser className="absolute right-4 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>

          {/* Email */}
          <div>
            <input
              type="email"
              name="email"
              placeholder="Your email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full h-12 px-4 bg-gray-50 border-0 rounded-md text-gray-700 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleInputChange}
              className="w-full h-12 px-4 pr-12 bg-gray-50 border-0 rounded-md text-gray-700 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
            >
              {showPassword ? <FaEyeSlash className="h-4 w-4" /> : <FaEye className="h-4 w-4" />}
            </button>
          </div>

          {/* Repeat Password */}
          <div className="relative">
            <input
              type={showRepeatPassword ? "text" : "password"}
              name="repeatPassword"
              placeholder="Repeat your password"
              value={formData.repeatPassword}
              onChange={handleInputChange}
              className="w-full h-12 px-4 pr-12 bg-gray-50 border-0 rounded-md text-gray-700 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
            />
            <button
              type="button"
              onClick={() => setShowRepeatPassword(!showRepeatPassword)}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
            >
              {showRepeatPassword ? <FaEyeSlash className="h-4 w-4" /> : <FaEye className="h-4 w-4" />}
            </button>
          </div>

          {/* Terms checkbox */}
          <div className="flex items-start space-x-3">
            <input
              type="checkbox"
              id="terms"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="w-4 h-4 mt-1 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-[#7800B0]"
            />
            <label htmlFor="terms" className="text-sm text-gray-600 leading-5">
              I agree all statements in{" "}
              <Link
                href="/terms"
                className="text-[#7800B0] underline hover:text-black transition-colors duration-200"
              >
                Terms of service
              </Link>
            </label>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full h-12 bg-[#7800B0] hover:bg-transparent border-2 border-[#7800B0] text-white hover:text-[#7800B0] font-medium rounded-md transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
          >
            SIGN UP
          </button>
        </form>

        {/* OR divider */}
        <div className="my-6 flex items-center gap-2">
          <div className="flex-1 h-px bg-gray-200"></div>
          <span className="text-gray-400 text-xs font-medium">or</span>
          <div className="flex-1 h-px bg-gray-200"></div>
        </div>

        {/* Google OAuth */}
        <div className="mt-0">
          <button
            type="button"
            onClick={() => signIn("google", { callbackUrl: "/DealerPortal" })}
            className="w-full h-12 flex items-center justify-center gap-2 bg-white border border-gray-300 text-gray-800 rounded-md shadow-sm hover:bg-gray-50 transition"
          >
            <svg className="h-5 w-5" viewBox="0 0 48 48">
              <g>
                <path fill="#4285F4" d="M44.5,20H24v8.5h11.7C34.6,33.9,30,37,24,37c-7.2,0-13-5.8-13-13s5.8-13,13-13c3.1,0,6,.8,8.3,2.3l6.4-6.4C35.4,4.5,29.9,2,24,2C12.4,2,3,11.4,3,23s9.4,21,21,21c10.5,0,20-8,20-21C44.9,22.8,44.7,21.4,44.5,20z"/>
                <path fill="#34A853" d="M6.3,14.8l7,5.1C15.3,16.5,19.3,14,24,14c3.1,0,6,.8,8.3,2.3l6.4-6.4C35.4,4.5,29.9,2,24,2C16.5,2,9.8,6.6,6.3,14.8z"/>
                <path fill="#FBBC05" d="M24,44c5.5,0,10.2-1.8,13.5-4.9l-6.2-5.1c-1.8,1.2-4.1,1.9-7.3,1.9c-6,0-10.9-3.9-12.7-9.3l-7,5.4C9.8,41.4,16.5,44,24,44z"/>
                <path fill="#EA4335" d="M44.5,20H24v8.5h11.7c-1,2.8-3.2,5-6.2,6.6l6.2,5.1c3.6-3.3,5.8-8,5.8-13.2C44.9,22.8,44.7,21.4,44.5,20z"/>
              </g>
            </svg>
            Continue with Google
          </button>
        </div>

        {/* Login link */}
        <div className="mt-8 text-center">
          <p className="text-gray-600 text-sm">
            Have already an account?{" "}
            <Link
              href="/Auth/login"
              className="text-[#7800B0] underline hover:text-black transition-colors duration-200"
            >
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
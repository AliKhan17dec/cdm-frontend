"use client";
import type React from "react";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { loginDealer } from "@/lib/api";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { signIn, signOut } from "next-auth/react";
const API_URL = process.env.NEXT_PUBLIC_API_URL as string;

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const router = useRouter();

  // Clear any NextAuth session on load (optional)
  useEffect(() => {
    signOut({ redirect: false });
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.password) return alert("Enter email & password.");
    if (!agreed) return alert("You must agree to the terms.");

    try {
      await loginDealer(formData); // sets cookie (no token handling)
      router.push("/DealerPortal");
    } catch (err) {
      console.error("Login error:", err);
      alert("Login failed.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-xl p-8">
        <h1 className="text-2xl font-semibold text-gray-800 text-center mb-8 tracking-wide">
          Login as Dealer
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <input
              type="email"
              name="email"
              placeholder="Your email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full h-12 px-4 bg-gray-50 border-0 rounded-md text-gray-700 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleInputChange}
              className="w-full h-12 px-4 pr-12 bg-gray-50 border-0 rounded-md text-gray-700 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? <FaEyeSlash className="h-4 w-4" /> : <FaEye className="h-4 w-4" />}
            </button>
          </div>

          <div className="flex items-start space-x-3">
            <input
              type="checkbox"
              id="terms"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="w-4 h-4 mt-1 text-blue-600 bg-gray-100 border-gray-300 rounded"
            />
            <label htmlFor="terms" className="text-sm text-gray-600 leading-5">
              I agree to the terms of service.
            </label>
          </div>

          <button
            type="submit"
            className="w-full h-12 bg-[#7800B0] hover:bg-transparent border-2 border-[#7800B0] text-white hover:text-[#7800B0] font-medium rounded-md"
          >
            LOGIN
          </button>
        </form>

        <div className="my-6 flex items-center gap-2">
          <div className="flex-1 h-px bg-gray-200"></div>
          <span className="text-gray-400 text-xs font-medium">or</span>
          <div className="flex-1 h-px bg-gray-200"></div>
        </div>

        {/* Google OAuth Login */}
        <div className="mt-0">
          <button
  type="button"
  onClick={async () => {
    // clear any previous Nest cookie
    await fetch(`${API_URL}/auth/logout`, { method: 'POST', credentials: 'include' }).catch(() => {});
    // start Google OAuth
    await signIn("google", { callbackUrl: "/DealerPortal" });
  }}
  className="w-full h-12 flex items-center justify-center gap-2 bg-white border border-gray-300 text-gray-800 rounded-md shadow-sm hover:bg-gray-50"
>
  Continue with Google
</button>
        </div>

        <div className="mt-8 text-center">
          <p className="text-gray-600 text-sm">
            Don&apos;t have an account?{" "}
            <Link href="/Auth/Register" className="text-[#7800B0] underline hover:text-black">
              Sign Up here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

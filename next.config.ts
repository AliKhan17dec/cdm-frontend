import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: [
      "res.cloudinary.com", // For Cloudinary images
      "example.com",        // For testing/demo images
      // Add more domains here if you use other CDNs or sources!
    ],
  },
  // Other config options (uncomment if needed)
  // reactStrictMode: true,
};

export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.dropbox.com",
        pathname: "/s/iugm23ankc88e1e/landingImage_test2.jpg",
      },
    ],
  },
};

export default nextConfig;

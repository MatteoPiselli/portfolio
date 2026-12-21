import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    // 90 : réservé au portrait du hero, l'élément principal de la page
    qualities: [75, 90],
  },
};

export default nextConfig;

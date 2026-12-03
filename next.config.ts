import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Always emit metadata tags inside <head> for all crawlers (WhatsApp, Telegram, Facebook, etc.)
  htmlLimitedBots: /.*/,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "awgndfmjxevvjsjhmydj.supabase.co",
      },
    ],
  },
};

export default nextConfig;

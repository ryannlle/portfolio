import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Short, shareable link to the resume: ryanle.vercel.app/resume
  async redirects() {
    return [{ source: "/resume", destination: "/Ryan-Le-Resume.pdf", permanent: false }];
  },
};

export default nextConfig;

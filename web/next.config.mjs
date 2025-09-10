/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [
      {
        hostname: "blogs-23vc.onrender.com",
        protocol: "https",
      },
      {
        hostname: "cdni.iconscout.com",
        protocol: "https",
      },
      {
        hostname: "localhost",
        protocol: "http", // Use "http" for local development
        port: "5000", // Specify the port your backend runs on
        pathname: "/uploads/**", // Optional: restrict to /uploads path
      },
    ],
  },
};

export default nextConfig;
  
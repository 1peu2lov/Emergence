import type { NextConfig } from "next";

function blobHostnameFromToken() {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) return null;
  const match = token.match(/^vercel_blob_rw_([A-Za-z0-9]+)_/);
  if (!match) return null;
  return `${match[1].toLowerCase()}.public.blob.vercel-storage.com`;
}

const blobHostname = blobHostnameFromToken();
const adminBase = (
  process.env.NEXT_PUBLIC_ADMIN_BASE_PATH ??
  process.env.ADMIN_BASE_PATH ??
  ""
)
  .trim()
  .replace(/^\/+|\/+$/g, "");

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      ...(blobHostname
        ? [
            {
              protocol: "https" as const,
              hostname: blobHostname,
              pathname: "/**",
            },
          ]
        : [
            {
              protocol: "https" as const,
              hostname: "*.public.blob.vercel-storage.com",
              pathname: "/**",
            },
          ]),
    ],
  },
  async rewrites() {
    if (!adminBase) return [];
    return [
      {
        source: `/${adminBase}`,
        destination: "/admin",
      },
      {
        source: `/${adminBase}/:path*`,
        destination: "/admin/:path*",
      },
    ];
  },
};

export default nextConfig;

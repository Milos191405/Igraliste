/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  outputFileTracingRoot: process.cwd(),
  async redirects() {
    return [
      {
        source: "/kreativna-radionica",
        destination: "/radionice",
        permanent: true,
      },
      {
        source: "/blog-za-najmladje",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/postani-deo-tima",
        destination: "/kontakt",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

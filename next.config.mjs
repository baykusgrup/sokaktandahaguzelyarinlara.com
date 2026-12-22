/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  async redirects() {
    // Eski statik site URL'lerini yeni yapıya taşı
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/haberler.html", destination: "/haberler", permanent: true },
      { source: "/haber1.html", destination: "/haberler/haber1", permanent: true },
      { source: "/haber2.html", destination: "/haberler/haber2", permanent: true },
      { source: "/haber3.html", destination: "/haberler/haber3", permanent: true },
    ];
  },
};

export default nextConfig;

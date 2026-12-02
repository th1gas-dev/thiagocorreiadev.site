import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Redireciona o endereço antigo /meus-links para /links
  async redirects() {
    return [{ source: "/meus-links", destination: "/links", permanent: true }];
  },
};

export default nextConfig;

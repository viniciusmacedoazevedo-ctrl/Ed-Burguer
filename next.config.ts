import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /** Os destaques agora vivem na página inicial; links antigos continuam valendo. */
  redirects: async () => [{ source: "/destaques", destination: "/#favoritos", permanent: false }],
  images: { formats: ["image/webp"], qualities: [75, 85] },
};

export default nextConfig;

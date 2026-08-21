import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // packages/ui y packages/search-client se consumen como fuente TS del
  // workspace, no como paquetes pre-compilados: hay que decirle a Next
  // que los transpile igual que al código de la app.
  transpilePackages: ["@selex/ui", "@selex/search-client"],
};

export default nextConfig;

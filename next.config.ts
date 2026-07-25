import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Permite acessar o dev server pelo IP da rede (ex.: celular no Wi‑Fi).
  // Sem isso, o Next bloqueia /_next/* e o React não hidrata — botões parecem
  // clicar (CSS), mas modais/JS não funcionam.
  allowedDevOrigins: [
    "10.93.255.186",
    "10.*.*.*",
    "192.168.*.*",
    "172.*.*.*",
  ],
};

export default nextConfig;

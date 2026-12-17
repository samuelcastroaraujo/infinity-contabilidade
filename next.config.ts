import type { NextConfig } from "next";

const SECURITY_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Canonicaliza o domínio sem www para www (evita "página alternativa com
  // tag canônica" no Search Console).
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "infinitycontabilidade.net" }],
        destination: "https://www.infinitycontabilidade.net/:path*",
        permanent: true,
      },
      // Páginas retiradas do ar em 17/12/2026. O redirecionamento evita link
      // quebrado para quem já tinha o endereço.
      {
        source:
          "/:page(pericia-contabil|abrir-empresa|calculadora-de-custo-para-tirar-cnpj)",
        destination: "/",
        permanent: false,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: SECURITY_HEADERS,
      },
    ];
  },
};

export default nextConfig;

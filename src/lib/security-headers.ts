/**
 * Cabeçalhos HTTP de segurança aplicados a todas as rotas pelo
 * `next.config.ts`. A geolocalização fica liberada para o próprio site porque
 * o cadastro de agricultor usa o GPS do aparelho.
 */
export const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(self), payment=(), usb=()",
  },
];

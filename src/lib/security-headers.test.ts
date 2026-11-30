import { describe, expect, it } from "vitest";

import { securityHeaders } from "@/lib/security-headers";

function header(key: string) {
  return securityHeaders.find((h) => h.key === key)?.value;
}

describe("securityHeaders (deploy)", () => {
  it("impede que outro site embuta as telas num iframe (clickjacking)", () => {
    expect(header("X-Frame-Options")).toBe("DENY");
    expect(header("Content-Security-Policy")).toBe("frame-ancestors 'none'");
  });

  it("desliga o sniffing de tipo e limita o referrer", () => {
    expect(header("X-Content-Type-Options")).toBe("nosniff");
    expect(header("Referrer-Policy")).toBe("strict-origin-when-cross-origin");
  });

  it("mantém a geolocalização (GPS do formulário) e bloqueia câmera e microfone", () => {
    const policy = header("Permissions-Policy");
    expect(policy).toContain("geolocation=(self)");
    expect(policy).toContain("camera=()");
    expect(policy).toContain("microphone=()");
  });
});

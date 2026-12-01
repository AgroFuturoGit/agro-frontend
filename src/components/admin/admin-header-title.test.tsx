import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import * as auth from "@/lib/auth";

import { AdminHeaderTitle } from "./admin-header-title";

function mockUser(role: auth.Role | null) {
  vi.spyOn(auth, "subscribeUserStorage").mockReturnValue(() => {});
  vi.spyOn(auth, "getUserSnapshot").mockReturnValue(
    role
      ? {
          id: "1",
          fullName: "Usuário Teste",
          email: "u@agro.com",
          cpf: "00000000000",
          role,
          dateOfBirth: null,
        }
      : null,
  );
}

describe("AdminHeaderTitle", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it.each<[auth.Role | null, string]>([
    ["ADMIN", "Painel administrativo"],
    ["MANAGER", "Painel de gestão"],
    ["TECHNICIAN", "Painel técnico"],
    ["FARMER", "Painel do agricultor"],
    [null, "Painel administrativo"],
  ])("exibe o título correto para o papel %s", (role, expectedTitle) => {
    mockUser(role);
    render(<AdminHeaderTitle />);

    expect(
      screen.getByRole("heading", { level: 1, name: expectedTitle }),
    ).toBeInTheDocument();
  });
});

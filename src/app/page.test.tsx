import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import HomePage from "@/app/page";
import { NAV_ITEMS, PROFILES } from "@/data/content";

vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => {
    const rest = Object.fromEntries(
      Object.entries(props).filter(
        ([key]) => key !== "fill" && key !== "priority",
      ),
    );
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...rest} />;
  },
}));

describe("HomePage", () => {
  afterEach(() => {
    cleanup();
  });

  it("renderiza hero, seções institucionais e CTAs para /login", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Gestão inteligente para o campo/i,
      }),
    ).toBeTruthy();

    const loginLinks = screen
      .getAllByRole("link")
      .filter((link) => link.getAttribute("href") === "/login");
    expect(loginLinks.length).toBeGreaterThanOrEqual(4);

    for (const profile of PROFILES) {
      expect(
        screen.getByRole("tab", { name: new RegExp(profile.role, "i") }),
      ).toBeTruthy();
    }
  });

  it("todos os links de âncora da navbar apontam para seções existentes na página", () => {
    const { container } = render(<HomePage />);

    for (const item of NAV_ITEMS) {
      const target = container.querySelector(item.href);
      expect(target, `Seção ${item.href} deve existir no DOM`).not.toBeNull();
    }
  });

  it("alterna o perfil selecionado no showcase de perfis (RBAC)", () => {
    render(<HomePage />);

    fireEvent.click(
      screen.getByRole("tab", { name: /Técnico Agrícola/i }),
    );

    expect(
      screen.getByRole("tabpanel", { name: "Técnico Agrícola" }),
    ).toBeTruthy();
    expect(screen.getByText("CREA · CFT · CFTA")).toBeTruthy();
  });

  it("alterna entre as abas da prévia interativa da plataforma", () => {
    render(<HomePage />);

    fireEvent.click(screen.getByRole("tab", { name: /Comunidades & GPS/i }));
    expect(
      screen.getByText("Comunidades vinculadas à cooperativa"),
    ).toBeTruthy();

    fireEvent.click(screen.getByRole("tab", { name: "Apontamentos" }));
    expect(screen.getByText("Últimos apontamentos de colheita")).toBeTruthy();
  });

  it("abre o menu mobile ao clicar no botão de navegação", async () => {
    render(<HomePage />);

    fireEvent.click(
      screen.getByRole("button", { name: "Abrir menu de navegação" }),
    );

    expect(
      await screen.findByRole("navigation", { name: "Navegação mobile" }),
    ).toBeTruthy();
  });
});

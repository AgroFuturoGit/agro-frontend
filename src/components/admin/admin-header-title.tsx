"use client";

import { useSyncExternalStore } from "react";

import {
  getUserSnapshot,
  subscribeUserStorage,
  type Role,
} from "@/lib/auth";

const TITLE_BY_ROLE: Record<Role, string> = {
  ADMIN: "Painel administrativo",
  MANAGER: "Painel de gestão",
  TECHNICIAN: "Painel técnico",
  FARMER: "Painel do agricultor",
};

function getServerSnapshot() {
  return null;
}

export function AdminHeaderTitle() {
  const user = useSyncExternalStore(
    subscribeUserStorage,
    getUserSnapshot,
    getServerSnapshot,
  );
  const title = user ? TITLE_BY_ROLE[user.role] : "Painel administrativo";

  return (
    <h1 className="min-w-0 truncate text-lg font-semibold text-foreground-strong md:text-2xl">
      {title}
    </h1>
  );
}

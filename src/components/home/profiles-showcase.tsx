"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PROFILES } from "@/data/content";
import { cn } from "@/lib/utils";

export function ProfilesShowcase() {
  const [activeId, setActiveId] = useState(PROFILES[0].id);
  const active = PROFILES.find((p) => p.id === activeId) ?? PROFILES[0];
  const ActiveIcon = active.icon;

  return (
    <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:items-start">
      {/* Lista de seleção de perfis */}
      <div
        role="tablist"
        aria-label="Perfis da plataforma"
        className="grid gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
      >
        {PROFILES.map((profile) => {
          const Icon = profile.icon;
          const isSelected = profile.id === active.id;
          return (
            <button
              key={profile.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(profile.id)}
              className={cn(
                "group flex w-full items-start gap-4 rounded-xl border p-4 text-left transition-all cursor-pointer",
                isSelected
                  ? "border-primary bg-card shadow-sm ring-1 ring-primary/20"
                  : "border-border bg-surface-subtle hover:border-primary/40 hover:bg-card",
              )}
            >
              <span
                className={cn(
                  "mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-lg transition-colors",
                  isSelected
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground group-hover:bg-primary/15",
                )}
              >
                <Icon className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-foreground-strong">
                    {profile.role}
                  </h3>
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-0.5 text-[11px] font-medium",
                      isSelected
                        ? "bg-secondary text-secondary-foreground"
                        : "bg-muted text-muted-foreground",
                    )}
                  >
                    {profile.badge}
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                  {profile.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Painel detalhado do perfil selecionado */}
      <Card
        role="tabpanel"
        aria-label={active.role}
        className="overflow-hidden rounded-2xl border-border bg-card p-0 shadow-sm lg:col-span-7"
      >
        <div className="border-b border-border bg-gradient-to-br from-secondary/70 via-card to-card p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-3">
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-xs">
                <ActiveIcon className="size-5" />
              </span>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-primary">
                  Perfil {active.role}
                </p>
                <p className="text-xs text-muted-foreground">{active.badge}</p>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card px-3.5 py-2 text-right">
              <p className="text-[11px] font-medium text-muted-foreground">
                {active.metricLabel}
              </p>
              <p className="text-sm font-bold text-foreground-strong">
                {active.metricValue}
              </p>
            </div>
          </div>

          <h4 className="mt-5 text-xl font-bold tracking-tight text-foreground-strong sm:text-2xl">
            {active.headline}
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {active.description}
          </p>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Principais permissões e rotinas
            </p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {active.capabilities.map((capability) => (
                <li
                  key={capability}
                  className="flex items-start gap-2.5 rounded-lg border border-border/70 bg-surface-subtle p-3 text-sm text-foreground"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>{capability}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <Layers className="size-3.5 text-primary" />
                Módulos:
              </span>
              {active.modules.map((mod) => (
                <Badge key={mod} variant="secondary" className="font-medium">
                  {mod}
                </Badge>
              ))}
            </div>

            <Link
              href="/login"
              className={buttonVariants({
                size: "sm",
                className: "gap-1.5",
              })}
            >
              Acessar como {active.role}
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </Card>
    </div>
  );
}

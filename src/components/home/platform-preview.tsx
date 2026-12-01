"use client";

import { useState } from "react";
import {
  BarChart3,
  CalendarCheck2,
  CheckCircle2,
  ClipboardList,
  MapPin,
  Sprout,
  TrendingUp,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  PREVIEW_COMMUNITIES,
  PREVIEW_CROPS,
  PREVIEW_HARVESTS,
} from "@/data/content";
import { cn } from "@/lib/utils";

type PreviewTab = "safras" | "comunidades" | "apontamentos";

const TABS: {
  id: PreviewTab;
  label: string;
  icon: typeof BarChart3;
  caption: string;
}[] = [
  {
    id: "safras",
    label: "Painel de Safras",
    icon: BarChart3,
    caption: "Planejado × realizado por cultura",
  },
  {
    id: "comunidades",
    label: "Comunidades & GPS",
    icon: MapPin,
    caption: "Base territorial e produtores ativos",
  },
  {
    id: "apontamentos",
    label: "Apontamentos",
    icon: ClipboardList,
    caption: "Lançamentos recentes de colheita",
  },
];

export function PlatformPreview() {
  const [tab, setTab] = useState<PreviewTab>("safras");

  return (
    <Card className="overflow-hidden rounded-2xl border-border bg-card p-0 shadow-lg">
      {/* Barra superior do mockup */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface-subtle px-5 py-3.5">
        <div className="flex items-center gap-3">
          <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
            <Sprout className="size-4" />
          </span>
          <div>
            <p className="text-sm font-semibold text-foreground-strong">
              ProduPlan · Prévia interativa do painel
            </p>
            <p className="text-xs text-muted-foreground">
              Alterne entre as visões para explorar os módulos reais da operação
            </p>
          </div>
        </div>

        <Badge variant="secondary" className="gap-1.5 font-medium">
          <TrendingUp className="size-3.5" />
          Safra 2025/2026 · 83% concluída
        </Badge>
      </div>

      {/* Layout interno com sidebar + conteúdo interativo */}
      <div className="grid lg:grid-cols-12">
        {/* Sidebar simulada */}
        <aside className="border-b border-border bg-sidebar p-4 lg:col-span-3 lg:border-r lg:border-b-0">
          <p className="mb-3 px-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Visões do painel
          </p>
          <div
            role="tablist"
            aria-label="Abas da prévia da plataforma"
            className="grid gap-1.5 sm:grid-cols-3 lg:grid-cols-1"
          >
            {TABS.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(item.id)}
                  className={cn(
                    "flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer",
                    active
                      ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-2xs"
                      : "text-sidebar-foreground hover:bg-muted/70",
                  )}
                >
                  <Icon className="size-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 hidden rounded-xl border border-border/80 bg-card p-3.5 lg:block">
            <p className="text-xs font-semibold text-foreground-strong">
              Dados ilustrativos
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              No ambiente autenticado, os números refletem automaticamente cada
              apontamento lançado pelos técnicos.
            </p>
          </div>
        </aside>

        {/* Área principal da aba ativa */}
        <div className="p-5 sm:p-6 lg:col-span-9">
          {tab === "safras" && (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-border/80 bg-surface-subtle p-4">
                  <p className="text-xs font-medium text-muted-foreground">
                    Expectativa planejada
                  </p>
                  <p className="mt-1 text-2xl font-bold tracking-tight text-foreground-strong">
                    40,7 t
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    4 culturas na safra ativa
                  </p>
                </div>

                <div className="rounded-xl border border-border/80 bg-surface-subtle p-4">
                  <p className="text-xs font-medium text-muted-foreground">
                    Volume colhido
                  </p>
                  <p className="mt-1 text-2xl font-bold tracking-tight text-primary">
                    33,0 t
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    +12% frente ao mês anterior
                  </p>
                </div>

                <div className="rounded-xl border border-border/80 bg-surface-subtle p-4">
                  <p className="text-xs font-medium text-muted-foreground">
                    Cumprimento de meta
                  </p>
                  <p className="mt-1 text-2xl font-bold tracking-tight text-foreground-strong">
                    81,1%
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1 text-xs text-primary">
                    <CheckCircle2 className="size-3.5" />
                    Dentro do calendário
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-border/80 bg-card">
                <div className="flex items-center justify-between border-b border-border/70 px-4 py-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Evolução por cultura
                  </p>
                  <span className="text-xs text-muted-foreground">
                    Realizado / Planejado
                  </span>
                </div>
                <div className="divide-y divide-border/70 px-4">
                  {PREVIEW_CROPS.map((crop) => (
                    <div
                      key={crop.name}
                      className="flex flex-col gap-2.5 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0 sm:w-44">
                        <p className="text-sm font-semibold text-foreground-strong">
                          {crop.name}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {crop.community}
                        </p>
                      </div>

                      <div className="flex flex-1 items-center gap-3 sm:max-w-xs">
                        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-gauge-track">
                          <div
                            className="h-full rounded-full bg-primary transition-all"
                            style={{ width: `${crop.progress}%` }}
                          />
                        </div>
                        <span className="w-10 text-right text-xs font-semibold text-foreground-strong">
                          {crop.progress}%
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-3 sm:justify-end">
                        <span className="text-xs text-muted-foreground">
                          <strong className="text-foreground-strong">
                            {crop.harvested}
                          </strong>{" "}
                          / {crop.planned}
                        </span>
                        <span
                          className={cn(
                            "rounded-full px-2.5 py-0.5 text-[11px] font-medium",
                            crop.status === "Atenção"
                              ? "bg-warning-muted text-warning-strong"
                              : "bg-success-muted text-primary",
                          )}
                        >
                          {crop.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === "comunidades" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="text-base font-semibold text-foreground-strong">
                    Comunidades vinculadas à cooperativa
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    Organização territorial com georreferenciamento e planos
                    ativos por comunidade
                  </p>
                </div>
                <Badge variant="secondary" className="gap-1.5">
                  <Users className="size-3.5" />
                  80 produtores ativos
                </Badge>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-3">
                {PREVIEW_COMMUNITIES.map((community) => (
                  <div
                    key={community.name}
                    className="flex flex-col justify-between rounded-xl border border-border bg-surface-subtle p-4"
                  >
                    <div>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-primary">
                        <MapPin className="size-3.5" />
                        {community.municipality}
                      </span>
                      <h5 className="mt-2 text-sm font-semibold text-foreground-strong">
                        {community.name}
                      </h5>
                      <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                        GPS: {community.coords}
                      </p>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2 border-t border-border/70 pt-3">
                      <div>
                        <p className="text-[11px] text-muted-foreground">
                          Produtores
                        </p>
                        <p className="text-base font-bold text-foreground-strong">
                          {community.producers}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] text-muted-foreground">
                          Planos ativos
                        </p>
                        <p className="text-base font-bold text-primary">
                          {community.activePlans}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "apontamentos" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="text-base font-semibold text-foreground-strong">
                    Últimos apontamentos de colheita
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    Lançamentos rastreáveis vinculados ao técnico responsável e
                    ao plano de produção
                  </p>
                </div>
                <Badge variant="secondary" className="gap-1.5">
                  <CalendarCheck2 className="size-3.5" />
                  Atualização instantânea
                </Badge>
              </div>

              <div className="divide-y divide-border/70 rounded-xl border border-border bg-surface-subtle">
                {PREVIEW_HARVESTS.map((entry) => (
                  <div
                    key={`${entry.producer}-${entry.date}`}
                    className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="text-sm font-semibold text-foreground-strong">
                        {entry.producer}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {entry.crop} · {entry.date}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="rounded-md border border-border bg-card px-2.5 py-1 font-mono text-xs text-muted-foreground">
                        {entry.technician}
                      </span>
                      <span className="rounded-full bg-success-muted px-3 py-1 text-xs font-bold text-primary">
                        {entry.quantity}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}

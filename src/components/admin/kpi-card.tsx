import type { LucideIcon } from "lucide-react";

import { EmptyValue, isEmptyValue } from "@/components/admin/empty-value";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type KpiCardProps = {
  label: string;
  /** Valor já formatado. `null`/`undefined`/`""` viram "—" (anunciado como "sem dados"). */
  value: React.ReactNode;
  hint?: React.ReactNode;
  /** Ícone decorativo à direita do label. */
  icon?: LucideIcon;
  highlight?: boolean;
  /** Skeleton do label, do ícone e do número no tamanho final. */
  loading?: boolean;
  /**
   * No `loading`, reserva também a linha da dica (para o card que terá
   * dica quando os dados chegarem). Sem efeito fora do `loading`.
   */
  reserveHint?: boolean;
  className?: string;
};

/**
 * Indicador de dashboard. Estrutura acessível: `<dl>` com `<dt>` (label +
 * ícone) e `<dd>` (valor e dica) como irmãos diretos — o label e o valor
 * ficam no mesmo elemento pai. Escala: rótulo/dica 16 → número 24 (no
 * máximo 2 degraus entre vizinhos). No destaque (`bg-secondary`), o texto
 * secundário usa `subtle-foreground` (o `muted-foreground` daria 4,30:1).
 */
export function KpiCard({
  label,
  value,
  hint,
  icon: Icon,
  highlight = false,
  loading = false,
  reserveHint = false,
  className,
}: KpiCardProps) {
  const secondaryText = highlight ? "text-subtle-foreground" : "text-muted-foreground";

  if (loading) {
    return (
      <Card
        aria-busy="true"
        className={cn("gap-0 p-4 sm:p-5", className)}
        variant={highlight ? "highlight" : "default"}
      >
        <div className="flex items-start justify-between gap-3">
          <Skeleton className="h-5 w-28" />
          {Icon ? <Skeleton className="size-8 rounded-lg" /> : null}
        </div>
        <Skeleton className="mt-3 h-8 w-24" />
        {reserveHint ? <Skeleton className="mt-1.5 h-5 w-32" /> : null}
        <span className="sr-only">Carregando {label}</span>
      </Card>
    );
  }

  return (
    <Card
      className={cn("gap-0 p-4 sm:p-5", className)}
      variant={highlight ? "highlight" : "default"}
    >
      <dl className="flex flex-col">
        <dt
          className={cn(
            "flex items-start justify-between gap-3 text-base font-medium",
            secondaryText,
          )}
        >
          {label}
          {Icon ? (
            <span
              aria-hidden="true"
              className={cn(
                "grid size-8 shrink-0 place-items-center rounded-lg",
                highlight
                  ? "bg-primary/15 text-primary"
                  : "bg-muted/80 text-muted-foreground",
              )}
            >
              <Icon aria-hidden="true" className="size-4" />
            </span>
          ) : null}
        </dt>
        <dd className="mt-3 text-kpi font-bold text-foreground-strong tabular-nums">
          {isEmptyValue(value) ? <EmptyValue /> : value}
        </dd>
        {hint ? (
          <dd className={cn("mt-1.5 text-base", secondaryText)}>{hint}</dd>
        ) : null}
      </dl>
    </Card>
  );
}

/** Grade dos KPIs: 2 colunas, 4 a partir de `lg`. */
export function KpiGrid({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("grid grid-cols-2 gap-4 lg:grid-cols-4", className)}>
      {children}
    </div>
  );
}

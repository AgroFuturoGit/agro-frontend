"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, Sprout } from "lucide-react";

import { ScrollLink } from "@/components/ScrollLink";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { NAV_ITEMS } from "@/data/content";

export function HomeHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-header/95 backdrop-blur supports-backdrop-filter:bg-header/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-foreground-strong"
        >
          <span className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground shadow-xs">
            <Sprout className="size-5" />
          </span>
          <span className="text-lg font-bold tracking-tight">ProduPlan</span>
        </Link>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <ScrollLink
              key={item.href}
              href={item.href}
              className="cursor-pointer transition-colors hover:text-foreground-strong"
            >
              {item.label}
            </ScrollLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className={buttonVariants({
              className: "hidden sm:inline-flex gap-1.5",
            })}
          >
            Acessar plataforma
            <ArrowRight className="size-4" />
          </Link>

          <Button
            type="button"
            variant="outline"
            size="icon"
            className="md:hidden"
            aria-label="Abrir menu de navegação"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="size-5" />
          </Button>
        </div>
      </div>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="right" className="w-72 p-0">
          <SheetHeader className="border-b border-border px-5 py-4">
            <SheetTitle className="flex items-center gap-2.5 text-base font-bold text-foreground-strong">
              <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
                <Sprout className="size-4" />
              </span>
              ProduPlan
            </SheetTitle>
          </SheetHeader>

          <nav
            aria-label="Navegação mobile"
            className="flex flex-1 flex-col gap-1 p-4"
          >
            {NAV_ITEMS.map((item) => (
              <ScrollLink
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary hover:text-secondary-foreground"
              >
                {item.label}
              </ScrollLink>
            ))}

            <div className="mt-4 border-t border-border pt-4">
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className={buttonVariants({
                  className: "w-full justify-center gap-1.5",
                })}
              >
                Acessar plataforma
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  );
}

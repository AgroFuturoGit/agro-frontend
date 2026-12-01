"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

import { FAQ_ITEMS } from "@/data/content";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-border rounded-2xl border border-border bg-card">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        return (
          <div key={item.question}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-surface-subtle cursor-pointer"
            >
              <span className="text-base font-semibold text-foreground-strong">
                {item.question}
              </span>
              <ChevronDown
                className={cn(
                  "size-5 shrink-0 text-muted-foreground transition-transform duration-200",
                  isOpen && "rotate-180 text-primary",
                )}
              />
            </button>
            {isOpen && (
              <div
                id={panelId}
                className="px-6 pb-5 text-sm leading-relaxed text-muted-foreground"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

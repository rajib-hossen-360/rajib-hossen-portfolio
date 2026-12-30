"use client";

import { useState } from "react";
import { ArrowRight, Code2, Database, Layers, Server, Wrench } from "lucide-react";
import { SKILL_CATEGORIES } from "@/lib/profile-data";

const CATEGORY_ICONS: Record<string, typeof Layers> = {
  frontend: Layers,
  backend: Server,
  database: Database,
  languages: Code2,
  tools: Wrench,
};

export function SkillsArchitectureMap() {
  const [activeId, setActiveId] = useState<string>("all");

  const visibleCategories =
    activeId === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeId);

  return (
    <div className="space-y-12">
      {/* Interactive System Architecture Layer Diagram */}
      <section
        aria-label="Full-Stack System Layer Architecture"
        className="border border-ink/25 bg-paper-alt p-6 sm:p-8"
      >
        <div className="mb-6 flex flex-col gap-3 border-b border-stone pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-oxide-ink">
              ARCHITECTURAL STACK MAP // NON-PERCENTAGE CAPABILITY VIEW
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-ink">
              How Each Technology Fits Into Production Systems
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setActiveId("all")}
            className={`self-start border px-3 py-1.5 font-mono text-xs uppercase tracking-[0.1em] transition-colors ${
              activeId === "all"
                ? "border-moss bg-moss text-paper"
                : "border-stone bg-paper text-ink hover:border-ink"
            }`}
          >
            Show All Layers (5)
          </button>
        </div>

        {/* 5-node interactive pipeline schematic */}
        <div className="grid gap-3 md:grid-cols-5">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Layers;
            const selected = activeId === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() =>
                  setActiveId((prev) =>
                    prev === category.id ? "all" : category.id
                  )
                }
                aria-pressed={selected}
                className={`group relative flex flex-col justify-between border p-4 text-left transition-colors ${
                  selected
                    ? "border-moss bg-moss text-paper"
                    : "border-ink/25 bg-paper text-ink hover:border-ink hover:bg-linen/30"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[11px] uppercase tracking-[0.12em] ${
                      selected ? "text-linen" : "text-oxide-ink"
                    }`}
                  >
                    {category.code}
                  </span>
                  <Icon
                    className={`h-4 w-4 ${
                      selected ? "text-paper" : "text-moss"
                    }`}
                    aria-hidden="true"
                  />
                </div>

                <div className="my-4">
                  <p className="font-serif text-lg font-semibold leading-snug">
                    {category.title}
                  </p>
                  <p
                    className={`mt-1 font-mono text-[11px] ${
                      selected ? "text-paper/85" : "text-ink-muted"
                    }`}
                  >
                    {category.items.length} core tools
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-current/20 pt-2 font-mono text-[10px] uppercase tracking-[0.1em]">
                  <span>{selected ? "Filtered" : "Inspect Layer"}</span>
                  {index < SKILL_CATEGORIES.length - 1 ? (
                    <ArrowRight className="h-3 w-3 opacity-75" aria-hidden="true" />
                  ) : (
                    <span>0{index + 1}</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        <p className="mt-4 font-mono text-xs text-ink-muted">
          Click any architectural layer above to isolate its technologies and
          verified project context below. No arbitrary skill percentage bars are
          used—only actual tools applied across repositories.
        </p>
      </section>

      {/* Detailed Category Breakdown */}
      <div className="space-y-8">
        {visibleCategories.map((category) => {
          const Icon = CATEGORY_ICONS[category.id] ?? Layers;
          return (
            <section
              key={category.id}
              aria-labelledby={`cat-${category.id}`}
              className="border border-ink/25 bg-paper"
            >
              <div className="flex flex-col gap-3 border-b border-stone bg-paper-alt px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-ink bg-paper">
                    <Icon className="h-4 w-4 text-moss" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-oxide-ink">
                      {category.code}
                    </p>
                    <h3
                      id={`cat-${category.id}`}
                      className="font-serif text-2xl font-semibold text-ink"
                    >
                      {category.title}
                    </h3>
                  </div>
                </div>
                <p className="max-w-xl text-sm text-ink-muted">
                  {category.summary}
                </p>
              </div>

              <div className="grid divide-y divide-stone md:grid-cols-2 md:divide-x md:divide-y-0">
                {category.items.map((item, idx) => (
                  <div
                    key={item.name}
                    className={`flex flex-col justify-between p-6 ${
                      idx >= 2 ? "md:border-t md:border-stone" : ""
                    }`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-serif text-xl font-semibold text-ink">
                          {item.name}
                        </h4>
                        <span className="border border-stone bg-paper-alt px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.08em] text-moss">
                          {item.roleInStack}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-ink-muted">
                        {item.usageContext}
                      </p>
                    </div>

                    <div className="mt-4 border-t border-stone/70 pt-3">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                        Verified Usage
                      </span>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {item.projects.map((proj) => (
                          <span
                            key={proj}
                            className="bg-linen/50 px-2 py-0.5 font-mono text-[11px] text-ink"
                          >
                            {proj}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

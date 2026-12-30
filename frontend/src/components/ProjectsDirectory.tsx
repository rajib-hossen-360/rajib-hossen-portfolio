"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { Project } from "@/types/portfolio";
import { ProjectCard } from "./ProjectCard";

interface ProjectsDirectoryProps {
  projects: Project[];
}

export function ProjectsDirectory({ projects }: ProjectsDirectoryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ["All", ...unique];
  }, [projects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;
      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.shortDescription.toLowerCase().includes(q) ||
        project.technologies.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [projects, selectedCategory, query]);

  return (
    <div className="space-y-8">
      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-4 border border-stone bg-paper-alt p-4 md:flex-row md:items-center md:justify-between">
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
        >
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`border px-3 py-1.5 font-mono text-xs uppercase tracking-[0.1em] transition-colors ${
                  active
                    ? "border-moss bg-moss text-paper"
                    : "border-stone bg-paper text-ink hover:border-ink"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
          <label htmlFor="project-search" className="sr-only">
            Search projects by name or technology
          </label>
          <input
            id="project-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by stack or title..."
            className="w-full border border-stone bg-paper py-2 pr-3 pl-9 text-sm text-ink placeholder:text-ink-muted/70"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="border border-stone bg-paper-alt p-10 text-center">
          <p className="font-serif text-xl text-ink">
            No matching projects found.
          </p>
          <p className="mt-1 text-sm text-ink-muted">
            Clear your search filter or choose &ldquo;All&rdquo; to inspect every project.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
            }}
            className="mt-4 border border-ink bg-paper px-4 py-2 font-mono text-xs uppercase tracking-[0.1em] text-ink hover:bg-linen/50"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}

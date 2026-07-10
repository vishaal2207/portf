"use client";

import { cn } from "@/lib/utils";

interface ProjectFilterProps {
  filters: string[];
  active: string;
  onChange: (filter: string) => void;
}

export function ProjectFilter({ filters, active, onChange }: ProjectFilterProps) {
  return (
    <div className="flex flex-wrap gap-3 rounded-full border border-white/10 bg-white/5 p-2 backdrop-blur-xl">
      {filters.map((filter) => {
        const isActive = filter === active;
        return (
          <button
            key={filter}
            type="button"
            onClick={() => onChange(filter)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 focus-ring",
              isActive ? "bg-accent text-white shadow-glow" : "text-white/68 hover:bg-white/8 hover:text-white",
            )}
            aria-pressed={isActive}
          >
            {filter}
          </button>
        );
      })}
    </div>
  );
}

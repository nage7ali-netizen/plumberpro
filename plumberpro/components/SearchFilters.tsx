"use client";

import { services } from "@/lib/data";
import { cn } from "@/lib/utils";

export interface FilterState {
  services: string[];
  minRating: number;
  maxPrice: number;
  availableOnly: boolean;
  verifiedOnly: boolean;
}

interface SearchFiltersProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  className?: string;
}

const ratingOptions = [0, 3, 4, 4.5];

export function SearchFilters({ filters, onChange, className }: SearchFiltersProps) {
  function toggleService(id: string) {
    const next = filters.services.includes(id)
      ? filters.services.filter((s) => s !== id)
      : [...filters.services, id];
    onChange({ ...filters, services: next });
  }

  return (
    <aside className={cn("space-y-8", className)} aria-label="Search filters">
      <div>
        <h3 className="text-sm font-bold text-ink">Service type</h3>
        <div className="mt-3 space-y-2.5">
          {services.map((s) => (
            <label key={s.id} className="flex cursor-pointer items-center gap-2.5 text-sm text-ink-soft">
              <input
                type="checkbox"
                checked={filters.services.includes(s.id)}
                onChange={() => toggleService(s.id)}
                className="size-4 rounded border-line text-primary focus:ring-primary"
              />
              {s.name}
            </label>
          ))}
        </div>
      </div>

      <div className="border-t border-line pt-6">
        <h3 className="text-sm font-bold text-ink">Minimum rating</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {ratingOptions.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => onChange({ ...filters, minRating: r })}
              className={cn(
                "rounded-pill px-3 py-1.5 text-xs font-semibold ring-1 ring-inset transition",
                filters.minRating === r
                  ? "bg-primary text-white ring-primary"
                  : "bg-white text-ink-soft ring-line hover:ring-primary/40"
              )}
            >
              {r === 0 ? "Any" : `${r}+ stars`}
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-line pt-6">
        <h3 className="text-sm font-bold text-ink">Max hourly rate: ${filters.maxPrice}</h3>
        <input
          type="range"
          min={50}
          max={150}
          step={5}
          value={filters.maxPrice}
          onChange={(e) => onChange({ ...filters, maxPrice: Number(e.target.value) })}
          className="mt-3 w-full accent-primary"
        />
      </div>

      <div className="space-y-3 border-t border-line pt-6">
        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-ink-soft">
          <input
            type="checkbox"
            checked={filters.availableOnly}
            onChange={(e) => onChange({ ...filters, availableOnly: e.target.checked })}
            className="size-4 rounded border-line text-primary focus:ring-primary"
          />
          Available now
        </label>
        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-ink-soft">
          <input
            type="checkbox"
            checked={filters.verifiedOnly}
            onChange={(e) => onChange({ ...filters, verifiedOnly: e.target.checked })}
            className="size-4 rounded border-line text-primary focus:ring-primary"
          />
          Verified only
        </label>
      </div>
    </aside>
  );
}

export const defaultFilters: FilterState = {
  services: [],
  minRating: 0,
  maxPrice: 150,
  availableOnly: false,
  verifiedOnly: false,
};

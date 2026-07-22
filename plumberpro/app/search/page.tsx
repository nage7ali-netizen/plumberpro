"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { plumbers, services } from "@/lib/data";
import { PlumberCard } from "@/components/PlumberCard";
import { SearchBar } from "@/components/SearchBar";
import { SearchFilters, defaultFilters, type FilterState } from "@/components/SearchFilters";
import { Button } from "@/components/ui/button";
import { StaggerGroup, StaggerItem } from "@/components/FadeIn";

function SearchResults() {
  const searchParams = useSearchParams();
  const zip = searchParams.get("zip");
  const serviceParam = searchParams.get("service");

  const [filters, setFilters] = useState<FilterState>({
    ...defaultFilters,
    services: serviceParam ? [serviceParam] : [],
  });
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const results = useMemo(() => {
    return plumbers.filter((p) => {
      if (filters.services.length > 0) {
        const serviceNames = filters.services.map(
          (id) => services.find((s) => s.id === id)?.name
        );
        if (!p.services.some((s) => serviceNames.includes(s))) return false;
      }
      if (filters.minRating > 0 && p.rating < filters.minRating) return false;
      if (p.hourlyRate > filters.maxPrice) return false;
      if (filters.availableOnly && !p.available) return false;
      if (filters.verifiedOnly && !p.verified) return false;
      return true;
    });
  }, [filters]);

  const activeServiceName = serviceParam
    ? services.find((s) => s.id === serviceParam)?.name
    : null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4">
        <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          {activeServiceName ? `${activeServiceName} plumbers` : "Plumbers"}
          {zip ? ` near ${zip}` : " near you"}
        </h1>
        <SearchBar variant="compact" />
      </div>

      <div className="mt-8 flex items-center justify-between lg:hidden">
        <p className="text-sm text-ink-soft">{results.length} plumbers found</p>
        <Button variant="secondary" size="sm" onClick={() => setMobileFiltersOpen(true)}>
          <SlidersHorizontal className="size-4" />
          Filters
        </Button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[260px_1fr]">
        <SearchFilters filters={filters} onChange={setFilters} className="hidden lg:block" />

        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div
              className="absolute inset-0 bg-ink/40"
              onClick={() => setMobileFiltersOpen(false)}
              aria-hidden="true"
            />
            <div className="relative ml-auto flex h-full w-[85%] max-w-sm flex-col gap-6 overflow-y-auto bg-white p-6 shadow-lift">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-ink">Filters</h2>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                  className="rounded-lg p-2 text-ink hover:bg-bg"
                >
                  <X className="size-5" />
                </button>
              </div>
              <SearchFilters filters={filters} onChange={setFilters} />
              <Button onClick={() => setMobileFiltersOpen(false)}>Show {results.length} results</Button>
            </div>
          </div>
        )}

        <div>
          <p className="hidden text-sm text-ink-soft lg:block">{results.length} plumbers found</p>

          {results.length === 0 ? (
            <div className="mt-6 rounded-card border border-dashed border-line bg-white p-12 text-center">
              <p className="text-base font-semibold text-ink">No plumbers match those filters</p>
              <p className="mt-1 text-sm text-ink-soft">Try widening your price range or clearing a filter.</p>
              <Button className="mt-4" variant="secondary" onClick={() => setFilters(defaultFilters)}>
                Reset filters
              </Button>
            </div>
          ) : (
            <StaggerGroup className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((plumber, i) => (
                <StaggerItem key={plumber.id}>
                  <PlumberCard plumber={plumber} priority={i < 3} />
                </StaggerItem>
              ))}
            </StaggerGroup>
          )}
        </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-20 text-center text-ink-soft">Loading results…</div>}>
      <SearchResults />
    </Suspense>
  );
}

"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { Search, MapPin, Filter, ChevronRight, Star, SlidersHorizontal, ShieldCheck } from "lucide-react";
import { PublicShell } from "@/components/navigation";
import { Button, SkeletonCard, EmptyState } from "@/components/ui";
import { SpotlightCard } from "@/components/react-bits";
import { useGsapReveal } from "@/lib/animations";
import { VEHICLES, type Vehicle } from "@/lib/vehicles";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const LOCATIONS = ["Glasgow", "Edinburgh", "Aberdeen", "Dundee", "Inverness"];
const MAKES = ["Toyota", "Ford", "Volkswagen", "Nissan", "BMW", "Tesla"];
const FUEL_TYPES = ["Petrol", "Diesel", "Electric", "Hybrid"];
const TRANSMISSIONS = ["Manual", "Automatic"];
const SEATING = ["5", "7"];

export default function Browse() {
  const listRef = useRef<HTMLUListElement>(null);
  const { driverPass } = useAppStore();
  const [query, setQuery] = useState("");
  const [matchMyBadge, setMatchMyBadge] = useState(false);
  const [sortBy, setSortBy] = useState<"relevance" | "price-asc" | "price-desc">("relevance");
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [filters, setFilters] = useState({
    location: "",
    make: "",
    fuel: "",
    transmission: "",
    seats: "",
  });
  const [loading, setLoading] = useState(false);

  const resetFilters = () => {
    setQuery("");
    setFilters({ location: "", make: "", fuel: "", transmission: "", seats: "" });
  };

  const toggleFilter = (key: keyof typeof filters, val: string) => {
    setFilters((prev) => ({
      ...prev,
      [key]: prev[key] === val ? "" : val,
    }));
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 350);
  };

  const filtered = VEHICLES.filter((v) => {
    if (query) {
      const q = query.toLowerCase();
      const match =
        v.title.toLowerCase().includes(q) ||
        v.location.toLowerCase().includes(q) ||
        v.make.toLowerCase().includes(q);
      if (!match) return false;
    }
    if (filters.location && v.location.toLowerCase() !== filters.location.toLowerCase()) return false;
    if (filters.make && v.make !== filters.make) return false;
    if (filters.fuel && v.fuel !== filters.fuel) return false;
    if (filters.transmission && v.transmission !== filters.transmission) return false;
    if (filters.seats && String(v.seats) !== filters.seats) return false;
    if (matchMyBadge && v.licensingAuthority !== driverPass.badgeAuthority) return false;
    return true;
  }).sort((a, b) => {
    if (sortBy === "price-asc") return a.weeklyPriceNum - b.weeklyPriceNum;
    if (sortBy === "price-desc") return b.weeklyPriceNum - a.weeklyPriceNum;
    return 0;
  });

  useGsapReveal(listRef, "li", [query, filters, sortBy]);

  const activeFilterCount = Object.values(filters).filter(Boolean).length;

  return (
    <PublicShell>
      <div className="bg-bone text-ink py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h1 className="text-display-lg text-ink">Browse vehicles</h1>
              <p className="text-body text-body-muted mt-1">
                Approved vehicles available for private-hire and ride-hailing rental across Scotland &amp; the UK.
              </p>
            </div>
            <Link
              href="/for-owners"
              className="inline-flex items-center gap-1 text-button-utility text-ink hover:text-amber transition-colors shrink-0"
            >
              Are you an owner? List a vehicle <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Search & Actions */}
          <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center mb-8">
            <form onSubmit={handleSearch} className="relative flex-1">
              <Search className="w-5 h-5 text-body-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search by make, model or city (e.g. Prius, Glasgow)…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="flex h-12 w-full rounded-pill pl-12 pr-28 border border-hairline-strong bg-surface-pearl text-ink placeholder:text-body-muted/70 text-body focus:outline-none focus:ring-2 focus:ring-amber"
              />
              <Button
                type="submit"
                size="sm"
                className="absolute right-1.5 top-1/2 -translate-y-1/2"
              >
                Search
              </Button>
            </form>

            <div className="flex items-center gap-3">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setShowMobileFilters((s) => !s)}
                className="lg:hidden flex-1"
              >
                <SlidersHorizontal className="w-4 h-4 mr-2" />
                Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ""}
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={resetFilters}
                disabled={activeFilterCount === 0 && !query}
                className="shrink-0"
              >
                <Filter className="w-4 h-4 mr-2" /> Reset
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Filters */}
            <aside
              className={cn(
                "lg:col-span-1 space-y-6 rounded-2xl border border-hairline bg-surface-pearl p-5 h-fit",
                showMobileFilters ? "block" : "hidden lg:block"
              )}
            >
              <FilterSection
                title="Location"
                options={LOCATIONS}
                value={filters.location}
                onChange={(v) => toggleFilter("location", v)}
              />
              <FilterSection
                title="Make"
                options={MAKES}
                value={filters.make}
                onChange={(v) => toggleFilter("make", v)}
              />
              <FilterSection
                title="Fuel type"
                options={FUEL_TYPES}
                value={filters.fuel}
                onChange={(v) => toggleFilter("fuel", v)}
              />
              <FilterSection
                title="Transmission"
                options={TRANSMISSIONS}
                value={filters.transmission}
                onChange={(v) => toggleFilter("transmission", v)}
              />
              <FilterSection
                title="Seats"
                options={SEATING}
                value={filters.seats}
                onChange={(v) => toggleFilter("seats", v)}
              />
            </aside>

            {/* Results */}
            <div className="lg:col-span-3">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-lead font-semibold text-ink">
                    {filtered.length} {filtered.length === 1 ? "vehicle" : "vehicles"} available
                  </h2>
                  <button
                    type="button"
                    onClick={() => setMatchMyBadge((m) => !m)}
                    className={cn(
                      "inline-flex items-center gap-1.5 px-3 py-1 rounded-pill text-xs font-semibold border transition-colors cursor-pointer",
                      matchMyBadge
                        ? "bg-amber border-amber text-white"
                        : "bg-surface-pearl border-hairline text-ink hover:border-amber"
                    )}
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Match {driverPass.badgeAuthority} Badge
                  </button>
                </div>
                <div className="flex items-center gap-2 text-caption">
                  <label htmlFor="sort-select" className="text-body-muted">
                    Sort by:
                  </label>
                  <select
                    id="sort-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                    className="rounded-lg border border-hairline-strong bg-surface-pearl px-3 py-1.5 text-ink font-medium focus:outline-none focus:ring-2 focus:ring-amber"
                  >
                    <option value="relevance">Relevance</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                </div>
              </div>

              {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {[1, 2, 3].map((i) => (
                    <SkeletonCard key={i} />
                  ))}
                </div>
              ) : filtered.length === 0 ? (
                <EmptyState
                  title="No vehicles match your filters"
                  description="Try clearing one or more filters or searching a different city."
                  ctaLabel="Reset filters"
                  onCtaClick={resetFilters}
                  icon={<Search className="w-6 h-6" />}
                />
              ) : (
                <ul ref={listRef} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filtered.map((vehicle) => (
                    <li key={vehicle.id}>
                      <VehicleCard vehicle={vehicle} driverAuthority={driverPass.badgeAuthority} />
                    </li>
                  ))}
                </ul>
              )}

              <p className="mt-8 text-caption text-body-muted">
                All listings are subject to driver verification, document approval, and final operator confirmation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </PublicShell>
  );
}

function FilterSection({
  title,
  options,
  value,
  onChange,
}: {
  title: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="space-y-2.5">
      <h3 className="text-xs font-semibold text-ink uppercase tracking-wider">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const active = value === opt;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => onChange(opt)}
              className={cn(
                "px-3 py-1.5 rounded-lg border text-caption transition-colors cursor-pointer",
                active
                  ? "bg-amber border-amber text-white font-semibold"
                  : "border-hairline bg-bone text-body-muted hover:border-amber hover:text-ink"
              )}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function VehicleCard({ vehicle, driverAuthority }: { vehicle: Vehicle; driverAuthority: string }) {
  const isZoneMatch = vehicle.licensingAuthority === driverAuthority;
  return (
    <Link href={`/vehicle/${vehicle.id}`} className="group block h-full">
      <SpotlightCard className="hover:border-amber h-full flex flex-col">
        <div className="relative h-48 bg-canvas-parchment overflow-hidden">
          <img
            src={vehicle.image}
            alt={vehicle.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-pill bg-surface-pearl/95 border border-hairline">
            <Star className="w-3.5 h-3.5 fill-amber text-amber" />
            <span className="text-xs font-semibold text-ink">{vehicle.rating}</span>
          </div>
          <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-pill bg-amber text-white font-semibold text-xs">
            {vehicle.licensingAuthority} Plate
          </span>
          {vehicle.lezCompliant && (
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-pill bg-stone-blue/90 text-white font-semibold text-[11px]">
              LEZ Ready
            </span>
          )}
        </div>
        <div className="p-4 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-2 mb-1">
              <h3 className="text-body font-semibold text-ink group-hover:text-amber transition-colors">
                {vehicle.year} {vehicle.title}
              </h3>
              <span className="text-body font-bold text-ink shrink-0">{vehicle.price}</span>
            </div>
            <p className="text-caption text-body-muted mb-3">
              {vehicle.location} &bull; {vehicle.term}
              {isZoneMatch && <span className="ml-2 text-egyptian font-semibold">&bull; Matches your badge</span>}
            </p>
            <div className="flex items-center gap-1.5 text-caption text-body-muted mb-3">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span>
                {vehicle.fuel} &bull; {vehicle.transmission} &bull; {vehicle.seats} seats
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {vehicle.features.slice(0, 3).map((feat) => (
                <span
                  key={feat}
                  className="px-2 py-0.5 rounded-md bg-bone text-ink text-xs font-medium border border-hairline"
                >
                  {feat}
                </span>
              ))}
            </div>
          </div>
          <div className="pt-3 border-t border-hairline flex items-center justify-between text-caption">
            <span className="font-semibold text-ink">
              {vehicle.price} / {vehicle.term}
            </span>
            <ChevronRight className="w-4 h-4 text-body-muted group-hover:text-ink transition-colors" />
          </div>
        </div>
      </SpotlightCard>
    </Link>
  );
}

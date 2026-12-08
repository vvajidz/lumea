"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import AOS from "aos";
import { ArrowRight, Search, Sparkles } from "lucide-react";
import { cn } from "cn";
import {
  CLINIC_SERVICES,
  formatCurrency,
  type ServiceCategory,
} from "@/lib/clinic-data";
import { ServiceCard } from "@/components/service-card";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const CATEGORIES: { value: "all" | ServiceCategory; label: string }[] = [
  { value: "all", label: "All Treatments (12)" },
  { value: "hair", label: "Hair & Scalp (4)" },
  { value: "facial", label: "Medical Facials (4)" },
  { value: "laser", label: "Laser & Aesthetic (2)" },
  { value: "package", label: "Signature Packages (2)" },
];

const CONCERN_MATCHER = [
  {
    concern: "Hair thinning or widening part",
    recommendationId: "exosome-scalp-regen",
    note: "Highest cellular signaling potency + 200x trichoscopy tracking",
  },
  {
    concern: "Flaky, oily, or congested scalp",
    recommendationId: "hydrascalp-detox",
    note: "Ultrasonic vortex scalp cleansing + copper peptides",
  },
  {
    concern: "Dull, dehydrated skin or clogged pores",
    recommendationId: "lumea-hydrafacial-md",
    note: "Zero-downtime 5-step glass-skin resurfacing",
  },
  {
    concern: "Acne scars, large pores, or fine lines",
    recommendationId: "glass-skin-microneedling",
    note: "Collagen remodeling paired with calming exosomes",
  },
  {
    concern: "Melasma, sun spots, or facial redness",
    recommendationId: "picoglow-pigment-laser",
    note: "Low-heat acoustic picosecond toning safe across skin tones",
  },
  {
    concern: "Complete head-to-toe pre-event glow",
    recommendationId: "total-crown-glow-ritual",
    note: "Combines HydraScalp Detox + HydraFacial MD (saves $65)",
  },
];

export function ServicesCatalog() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("category");
  const validInitial =
    initialCat === "hair" ||
    initialCat === "facial" ||
    initialCat === "laser" ||
    initialCat === "package"
      ? initialCat
      : "all";

  const [category, setCategory] = useState<"all" | ServiceCategory>(validInitial);
  const [query, setQuery] = useState("");
  const [selectedConcern, setSelectedConcern] = useState<string>(
    CONCERN_MATCHER[0].concern
  );

  const filteredServices = useMemo(() => {
    const q = query.toLowerCase().trim();
    return CLINIC_SERVICES.filter((service) => {
      if (category !== "all" && service.category !== category) return false;
      if (!q) return true;
      const haystack = `${service.name} ${service.tagline} ${service.description} ${service.idealFor.join(" ")}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [category, query]);

  const activeMatch = CONCERN_MATCHER.find(
    (c) => c.concern === selectedConcern
  );
  const recommendedService = CLINIC_SERVICES.find(
    (s) => s.id === activeMatch?.recommendationId
  );

  useEffect(() => {
    const timer = window.setTimeout(() => {
      AOS.refresh();
    }, 50);
    return () => window.clearTimeout(timer);
  }, [category, query]);

  return (
    <div className="space-y-12">
      {/* Interactive Treatment Goal Matcher */}
      <Card
        data-aos="fade-up"
        className="border-primary/20 bg-[#F4EFE6] p-6 sm:p-8"
      >
        <CardContent className="grid gap-6 p-0 lg:grid-cols-12 lg:items-center">
          <div className="space-y-2 lg:col-span-5">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#8C5E3A]">
              <Sparkles className="size-3.5" />
              Quick Protocol Finder
            </div>
            <h2 className="font-serif text-2xl font-semibold text-foreground sm:text-3xl">
              Not Sure Where to Start?
            </h2>
            <p className="text-sm text-muted-foreground">
              Select your primary hair or skin goal to see our physicians&apos;
              most recommended starting protocol.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 lg:col-span-4">
            {CONCERN_MATCHER.map((item) => (
              <button
                key={item.concern}
                type="button"
                onClick={() => setSelectedConcern(item.concern)}
                className={cn(
                  "rounded-full border px-3.5 py-2 text-left text-xs font-medium transition-all",
                  selectedConcern === item.concern
                    ? "border-primary bg-primary text-primary-foreground shadow-xs"
                    : "border-border bg-white text-foreground hover:border-primary/40"
                )}
              >
                {item.concern}
              </button>
            ))}
          </div>

          {recommendedService && activeMatch && (
            <div className="rounded-2xl border border-border bg-white p-5 shadow-xs lg:col-span-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                Recommended Match
              </p>
              <p className="mt-1 font-serif text-xl font-semibold text-foreground">
                {recommendedService.name}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {activeMatch.note}
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-border/70 pt-3">
                <span className="text-sm font-bold text-primary">
                  {formatCurrency(recommendedService.price)} ·{" "}
                  {recommendedService.durationMin}m
                </span>
                <Link
                  href={`/book?service=${recommendedService.id}`}
                  className={cn(
                    buttonVariants({ size: "sm" }),
                    "rounded-full px-3.5 text-xs font-semibold"
                  )}
                >
                  Book
                  <ArrowRight className="ml-1 size-3" />
                </Link>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Filter & Search Bar */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <Tabs
          value={category}
          onValueChange={(val) => setCategory(val as "all" | ServiceCategory)}
        >
          <TabsList className="flex h-auto! w-full flex-wrap justify-start gap-1 rounded-2xl bg-secondary/70 p-1.5 sm:w-fit">
            {CATEGORIES.map((cat) => (
              <TabsTrigger
                key={cat.value}
                value={cat.value}
                className="flex-none rounded-xl px-3.5 py-2 text-xs font-medium sm:px-4 sm:text-sm"
              >
                {cat.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search PRP, HydraFacial, scars..."
            className="h-10 rounded-full bg-card pl-10 text-sm"
            aria-label="Search clinic treatments"
          />
        </div>
      </div>

      {/* Results Grid */}
      {filteredServices.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-border bg-card p-12 text-center">
          <p className="font-serif text-2xl font-semibold text-foreground">
            No matching treatments found
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Try clearing your search or switching to All Treatments.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("all");
              setQuery("");
            }}
            className={cn(
              buttonVariants({ variant: "outline" }),
              "mt-4 rounded-full"
            )}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service, idx) => (
            <div
              key={service.id}
              data-aos="fade-up"
              data-aos-delay={(idx % 3) * 80}
              className="h-full"
            >
              <ServiceCard service={service} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

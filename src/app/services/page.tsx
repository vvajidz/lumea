import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  CalendarCheck2,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { cn } from "cn";
import { CLINIC_FAQS, TESTIMONIALS } from "@/lib/clinic-data";
import { ServicesCatalog } from "@/components/services-catalog";
import { TestimonialCard } from "@/components/testimonial-card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Hair & Facial Services",
  description:
    "Explore Lumea's full clinical menu: PRP & Exosome Hair Restoration, HydraFacial MD, Microneedling, PicoGlow Laser, and Signature Packages.",
};

const SERIES_SAVINGS = [
  {
    title: "3-Session Hair Density Series",
    discount: "Save 12%",
    details:
      "Ideal for PRP Hair Follicle Revival or LLLT schedules. Includes baseline, midpoint, and 12-week 200x trichoscopy comparison scans.",
  },
  {
    title: "4-Session Glass Skin Cadence",
    discount: "Save 15%",
    details:
      "Alternate HydraFacial MD and Bio-Revitalization Glass Peels every 3–4 weeks for sustained pore refinement and barrier luminosity.",
  },
  {
    title: "Complimentary First-Visit Diagnostics",
    discount: "Included Free",
    details:
      "Every new patient receives VISIA 3D facial imaging or digital scalp mapping ($120 value) before any procedure begins.",
  },
];

export default function ServicesPage() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="border-b border-border/70 bg-gradient-to-b from-[#F5F0E8] to-background py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            data-aos="fade-up"
            className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
          >
            <div className="max-w-3xl space-y-4">
              <Badge
                variant="secondary"
                className="rounded-full bg-white px-3.5 py-1 text-xs font-medium text-primary"
              >
                <Sparkles className="mr-1.5 size-3.5 text-[#B68963]" />
                Clinical Treatment Menu
              </Badge>
              <h1 className="font-serif text-4xl font-semibold text-foreground sm:text-5xl">
                Evidence-Based Hair, Scalp & Facial Treatments
              </h1>
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                Every service includes clinician consultation, sterile medical
                consumables, and customized post-care guidance—with clear
                upfront pricing and zero hidden fees.
              </p>
            </div>
            <Link
              href="/book"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 shrink-0 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground"
              )}
            >
              <CalendarCheck2 className="mr-1.5 size-4" />
              Book Any Treatment
            </Link>
          </div>
        </div>
      </section>

      {/* Catalog */}
      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <Suspense
          fallback={
            <div className="rounded-2xl border border-border bg-card p-10 text-center text-sm text-muted-foreground">
              Loading clinical treatment menu...
            </div>
          }
        >
          <ServicesCatalog />
        </Suspense>
      </section>

      {/* Treatment Series & Pre/Post Care */}
      <section className="border-y border-border/70 bg-secondary/35 py-16">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {SERIES_SAVINGS.map((item, idx) => (
              <Card
                key={item.title}
                data-aos="fade-up"
                data-aos-delay={idx * 90}
                className="border-border/80 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <CardContent className="space-y-3 p-0">
                  <Badge className="rounded-full bg-[#B68963]/15 text-[#8C5E3A] hover:bg-[#B68963]/20">
                    {item.discount}
                  </Badge>
                  <h3 className="font-serif text-2xl font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.details}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div
            data-aos="fade-up"
            className="grid gap-6 rounded-3xl border border-border bg-card p-8 md:grid-cols-2"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                <ShieldCheck className="size-4" />
                Before Your Visit
              </div>
              <h3 className="font-serif text-2xl font-semibold text-foreground">
                Pre-Treatment Preparation
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>
                    <strong>Facials & Lasers:</strong> Pause active retinoids,
                    glycolic acids, and direct sun exposure 48–72 hours prior.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>
                    <strong>PRP & Scalp Care:</strong> Arrive with clean,
                    product-free hair and hydrate well with water beforehand.
                  </span>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#8C5E3A]">
                <Sparkles className="size-4" />
                Aftercare Concierge
              </div>
              <h3 className="font-serif text-2xl font-semibold text-foreground">
                Post-Treatment Recovery
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#8C5E3A]" />
                  <span>
                    <strong>Skin Barrier Support:</strong> Use gentle ceramide
                    cleansers and broad-spectrum SPF 50 daily following laser or
                    microneedling.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#8C5E3A]" />
                  <span>
                    <strong>Follicle Protection:</strong> Avoid vigorous sauna
                    heat or hair dye for 24–48 hours after scalp infusions.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials + FAQ */}
      <section className="mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6 lg:px-8">
        <div data-aos="fade-up">
          <h2 className="font-serif text-3xl font-semibold text-foreground sm:text-4xl">
            Client Reviews by Treatment
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.slice(0, 3).map((t, idx) => (
              <div
                key={t.id}
                data-aos="fade-up"
                data-aos-delay={idx * 90}
                className="h-full"
              >
                <TestimonialCard testimonial={t} />
              </div>
            ))}
          </div>
        </div>

        <div data-aos="fade-up" className="max-w-3xl">
          <h2 className="font-serif text-3xl font-semibold text-foreground">
            Treatment FAQs
          </h2>
          <Accordion className="mt-6 space-y-3">
            {CLINIC_FAQS.map((faq) => (
              <AccordionItem
                key={faq.id}
                value={faq.id}
                className="rounded-2xl border border-border bg-card px-5"
              >
                <AccordionTrigger className="py-4 text-left font-serif text-lg font-semibold hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </div>
  );
}

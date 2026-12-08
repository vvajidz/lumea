import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CalendarCheck2,
  CheckCircle2,
  Clock,
  HeartHandshake,
  Microscope,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
} from "lucide-react";
import { cn } from "cn";
import {
  CLINIC_FAQS,
  CLINIC_INFO,
  CLINIC_SERVICES,
  SPECIALISTS,
  TESTIMONIALS,
} from "@/lib/clinic-data";
import { ServiceCard } from "@/components/service-card";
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

const FEATURED_SERVICES = CLINIC_SERVICES.filter((s) => s.popular).slice(0, 4);

const PATIENT_JOURNEY = [
  {
    step: "01",
    title: "200x Scalp & 3D Skin Scan",
    description:
      "Every first visit begins with complimentary digital trichoscopy or VISIA facial imaging to map follicle density, hydration, and pigment below the surface.",
    icon: Microscope,
  },
  {
    step: "02",
    title: "Doctor-Crafted Protocol",
    description:
      "Your board-certified dermatologist or trichologist designs a transparent treatment cadence tailored to your hair biology, skin tone, and timeline.",
    icon: Stethoscope,
  },
  {
    step: "03",
    title: "Calm Sanctuary Treatment",
    description:
      "Relax in sunlit, acoustic-insulated private suites with medical-grade HEPA air filtration, chilled comfort protocols, and zero clinic rush.",
    icon: Sparkles,
  },
  {
    step: "04",
    title: "Measurable Progress Care",
    description:
      "Leave with a simplified home regimen and scheduled comparison imaging so you can see tangible density and glow improvements visit after visit.",
    icon: CheckCircle2,
  },
];

const OUTCOME_METRICS = [
  {
    metric: "+34%",
    label: "Average Follicle Density Gain",
    detail: "Measured at 12 weeks across Exosome & PRP Hair Revival patients",
  },
  {
    metric: "98%",
    label: "Zero-Downtime Satisfaction",
    detail: "Clients returning to work or dinner immediately after facial & scalp care",
  },
  {
    metric: "4.96★",
    label: "Verified Patient Rating",
    detail: "Across 1,420+ post-treatment reviews in SoHo, New York",
  },
  {
    metric: "I – VI",
    label: "All Fitzpatrick Skin Tones",
    detail: "Calibrated non-thermal lasers & peels safe for melanin-rich skin",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-border/70 bg-gradient-to-b from-[#F5F0E8] via-background to-background">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:gap-10 sm:px-6 sm:py-16 md:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8">
          {/* Left Editorial Copy */}
          <div data-aos="fade-right" className="space-y-6 sm:space-y-7 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-[11px] font-medium text-primary sm:px-3.5 sm:text-xs">
              <Sparkles className="size-3.5 shrink-0 text-[#B68963]" />
              <span>SoHo Medical Trichology & Facial Aesthetics</span>
            </div>

            <h1 className="font-serif text-3xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Clinical Precision for{" "}
              <span className="italic text-primary">Radiant Skin</span> &{" "}
              <span className="italic text-[#8C5E3A]">Resilient Hair</span>.
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-lg">
              Lumea unites board-certified dermatologists, trichology physicians,
              and bespoke facialists inside a serene SoHo sanctuary. Experience
              PRP & exosome hair restoration, HydraFacial MD, and glass-skin
              lasers built around real diagnostics—never guesswork.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <Link
                href="/book"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-11 w-full justify-center rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 sm:h-12 sm:w-auto"
                )}
              >
                <CalendarCheck2 className="mr-1 size-4" />
                Book Your Appointment
              </Link>
              <Link
                href="/services"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-11 w-full justify-center rounded-full border-border bg-background/80 px-6 text-sm font-semibold hover:bg-secondary sm:h-12 sm:w-auto"
                )}
              >
                Explore All Treatments
                <ArrowRight className="ml-1 size-4" />
              </Link>
            </div>

            {/* Quick Social Proof Row */}
            <div className="flex flex-wrap items-center gap-6 pt-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="flex text-[#C18952]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-3.5 fill-current" />
                  ))}
                </div>
                <span className="font-semibold text-foreground">4.96 / 5</span>
                <span>(1,420+ verified visits)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="size-4 text-primary" />
                <span>FDA-Cleared Medical Protocols</span>
              </div>
            </div>
          </div>

          {/* Right Hero Photography */}
          <div
            data-aos="zoom-in"
            data-aos-delay="120"
            className="relative space-y-3 lg:col-span-6"
          >
            <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-border/80 bg-secondary shadow-xl sm:rounded-3xl">
              <Image
                src="/images/hero-clinic.jpg"
                alt="Lumea Hair & Facial Clinic sunlit travertine treatment suite"
                fill
                priority
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="hidden bg-gradient-to-t from-[#1C2C26]/55 via-transparent to-transparent sm:absolute sm:inset-0 sm:block" />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/80 bg-white/95 p-3.5 shadow-md backdrop-blur-md sm:animate-float-gentle sm:absolute sm:right-4 sm:bottom-4 sm:left-4 sm:border-white/25 sm:bg-white/90 sm:p-4">
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-[#8C5E3A] sm:text-[11px]">
                  First-Visit Inclusion
                </p>
                <p className="font-serif text-base font-semibold text-foreground sm:text-lg">
                  Complimentary 200x Scalp & VISIA Skin Diagnostic
                </p>
              </div>
              <Link
                href="/book"
                className={cn(
                  buttonVariants({ size: "sm" }),
                  "shrink-0 rounded-full bg-primary px-4 text-xs font-semibold text-primary-foreground"
                )}
              >
                Claim Consult
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST STATS STRIP */}
      <section className="border-b border-border bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 md:grid-cols-4 lg:px-8">
          {CLINIC_INFO.stats.map((stat, idx) => (
            <div
              key={stat.label}
              data-aos="fade-up"
              data-aos-delay={idx * 80}
              className="text-center md:text-left"
            >
              <p className="font-serif text-3xl font-semibold text-[#EAD2BA] sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-primary-foreground/80">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. TWO CLINICAL PILLARS (HAIR & FACIAL) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div data-aos="fade-up" className="mx-auto max-w-2xl text-center">
          <Badge
            variant="secondary"
            className="mb-3 rounded-full px-3.5 py-1 text-xs font-medium text-primary"
          >
            Dual-Specialty Excellence
          </Badge>
          <h2 className="font-serif text-3xl font-semibold text-foreground sm:text-4xl">
            Two Dedicated Clinics Under One Quiet Roof
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Whether restoring thinning hair density or rebuilding a luminous
            skin barrier, our physicians collaborate across scalp and skin
            health.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {/* Hair & Scalp Pillar */}
          <Card
            data-aos="fade-right"
            className="overflow-hidden border-border/80 bg-[#F7F3EC] p-5 transition-all duration-500 hover:-translate-y-1 hover:shadow-lg sm:p-8"
          >
            <CardContent className="space-y-6 p-0">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                  Hair Restoration & Trichology
                </span>
                <Microscope className="size-6 text-primary" />
              </div>
              <div>
                <h3 className="font-serif text-3xl font-semibold text-foreground">
                  Scalp Vitality & Follicle Regrowth
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Led by Dr. Marcus Thorne, MD, FISHRS. We combine 200x digital
                  trichoscopy with autologous PRP, sterile Exosome signaling,
                  and ultrasonic HydraScalp detoxification to stop shedding and
                  thicken hair naturally.
                </p>
              </div>
              <ul className="space-y-2 text-sm text-foreground/85">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-primary" />
                  PRP Hair Follicle Revival & Exosome Scalp Therapy
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-primary" />
                  HydraScalp Microbiome Detox & Peptide Oxygenation
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-primary" />
                  Low-Level 650nm Laser Density Photobiomodulation
                </li>
              </ul>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/services?category=hair"
                  className={cn(
                    buttonVariants({ variant: "default" }),
                    "rounded-full bg-primary px-5 text-xs font-semibold"
                  )}
                >
                  Explore Hair Treatments
                  <ArrowRight className="ml-1.5 size-3.5" />
                </Link>
                <Link
                  href="/book?service=prp-hair-revival"
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    "rounded-full bg-white/80 px-5 text-xs font-semibold"
                  )}
                >
                  Book Scalp Scan
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Facial & Skin Pillar */}
          <Card
            data-aos="fade-left"
            data-aos-delay="100"
            className="overflow-hidden border-border/80 bg-[#F3EFE9] p-5 transition-all duration-500 hover:-translate-y-1 hover:shadow-lg sm:p-8"
          >
            <CardContent className="space-y-6 p-0">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#B68963]/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#8C5E3A]">
                  Medical Facials & Laser Aesthetics
                </span>
                <Sparkles className="size-6 text-[#8C5E3A]" />
              </div>
              <div>
                <h3 className="font-serif text-3xl font-semibold text-foreground">
                  Glass-Skin Facials & Pigment Lasers
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Directed by Dr. Elena Vance, MD, FAAD. From zero-downtime
                  HydraFacial MD and hyperbaric oxygen domes to precision
                  microneedling and PicoGlow pigment lasers—customized for all
                  skin tones.
                </p>
              </div>
              <ul className="space-y-2 text-sm text-foreground/85">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-[#8C5E3A]" />
                  Lumea Signature HydraFacial MD & Lymphatic Sculpting
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-[#8C5E3A]" />
                  Glass Skin Microneedling + Regenerative Exosomes
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-[#8C5E3A]" />
                  PicoGlow Melasma Laser & ClearSilk Redness Refinement
                </li>
              </ul>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/services?category=facial"
                  className={cn(
                    buttonVariants({ variant: "default" }),
                    "rounded-full bg-primary px-5 text-xs font-semibold"
                  )}
                >
                  Explore Facial Treatments
                  <ArrowRight className="ml-1.5 size-3.5" />
                </Link>
                <Link
                  href="/book?service=lumea-hydrafacial-md"
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    "rounded-full bg-white/80 px-5 text-xs font-semibold"
                  )}
                >
                  Book Facial Consult
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 4. MOST REQUESTED TREATMENTS */}
      <section className="border-y border-border/70 bg-secondary/35 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            data-aos="fade-up"
            className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end"
          >
            <div>
              <Badge
                variant="secondary"
                className="mb-2 rounded-full bg-white px-3 py-0.5 text-xs font-medium text-primary"
              >
                Patient Favorites
              </Badge>
              <h2 className="font-serif text-3xl font-semibold text-foreground sm:text-4xl">
                Signature Hair & Facial Treatments
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
                Transparent pricing, medical-grade actives, and zero surprise
                upsells. Choose a treatment below or reserve a custom diagnostic
                visit.
              </p>
            </div>
            <Link
              href="/services"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "rounded-full bg-white px-5 text-xs font-semibold"
              )}
            >
              View All 12 Treatments
              <ArrowRight className="ml-1.5 size-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {FEATURED_SERVICES.map((service, idx) => (
              <div
                key={service.id}
                data-aos="fade-up"
                data-aos-delay={idx * 90}
                className="h-full"
              >
                <ServiceCard service={service} compact />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CLINICAL OUTCOMES & PATIENT JOURNEY */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div data-aos="fade-right" className="space-y-6 lg:col-span-5">
            <Badge
              variant="secondary"
              className="rounded-full px-3 py-1 text-xs font-medium text-primary"
            >
              Proven Clinical Outcomes
            </Badge>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
              How Every Lumea Transformation Unfolds
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              We never rely on one-size-fits-all spa menus. Every hair follicle
              and facial complexion is photographed, measured, and paired with
              evidence-based modalities that respect your skin barrier.
            </p>

            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2 sm:gap-4">
              {OUTCOME_METRICS.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-border bg-card p-3.5 shadow-2xs sm:p-4"
                >
                  <p className="font-serif text-2xl font-bold text-primary sm:text-3xl">
                    {item.metric}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-foreground">
                    {item.label}
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-muted-foreground">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {PATIENT_JOURNEY.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Card
                  key={item.step}
                  data-aos="fade-up"
                  data-aos-delay={idx * 90}
                  className="border-border/80 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-md"
                >
                  <CardContent className="space-y-3 p-0">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#8C5E3A]">
                        STEP {item.step}
                      </span>
                      <div className="flex size-9 items-center justify-center rounded-full bg-secondary text-primary">
                        <Icon className="size-4" />
                      </div>
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. CLIENT TESTIMONIALS */}
      <section className="border-y border-border/70 bg-[#F6F2EB] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            data-aos="fade-up"
            className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end"
          >
            <div className="max-w-2xl">
              <Badge
                variant="secondary"
                className="mb-2 rounded-full bg-white px-3 py-0.5 text-xs font-medium text-primary"
              >
                Verified Patient Stories
              </Badge>
              <h2 className="font-serif text-3xl font-semibold text-foreground sm:text-4xl">
                Real Results Across Hair & Facial Care
              </h2>
              <p className="mt-2 text-sm text-muted-foreground sm:text-base">
                Read why over 18,400 patients trust Lumea with their hair
                density, skin clarity, and pre-event glow.
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-border bg-white px-4 py-3 shadow-2xs">
              <div className="flex text-[#C18952]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </div>
              <div className="text-xs">
                <p className="font-bold text-foreground">4.96 out of 5</p>
                <p className="text-muted-foreground">1,420+ Verified Reviews</p>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((t, idx) => (
              <div
                key={t.id}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 90}
                className="h-full"
              >
                <TestimonialCard testimonial={t} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SPECIALIST TEAM PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div
          data-aos="fade-up"
          className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <Badge
              variant="secondary"
              className="mb-2 rounded-full px-3 py-0.5 text-xs font-medium text-primary"
            >
              Board-Certified Expertise
            </Badge>
            <h2 className="font-serif text-3xl font-semibold text-foreground sm:text-4xl">
              Meet Your Clinical Specialists
            </h2>
          </div>
          <Link
            href="/about"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "rounded-full px-5 text-xs font-semibold"
            )}
          >
            Full Team & Credentials
            <ArrowRight className="ml-1.5 size-3.5" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SPECIALISTS.map((sp, idx) => (
            <Card
              key={sp.id}
              data-aos="fade-up"
              data-aos-delay={idx * 90}
              className="flex flex-col justify-between border-border/80 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <CardContent className="space-y-4 p-0">
                <div className="flex items-center gap-3.5">
                  <div
                    className="flex size-13 shrink-0 items-center justify-center rounded-full font-serif text-lg font-semibold text-white shadow-xs"
                    style={{ backgroundColor: sp.accentColor }}
                  >
                    {sp.initials}
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-foreground">
                      {sp.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#8C5E3A]">
                      {sp.credentials}
                    </p>
                  </div>
                </div>

                <p className="text-xs font-medium text-primary">{sp.role}</p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {sp.bio}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {sp.specialties.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-medium text-foreground/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </CardContent>

              <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-3 text-xs">
                <span className="flex items-center gap-1 text-muted-foreground">
                  <Award className="size-3.5 text-primary" />
                  {sp.experienceYears} yrs exp.
                </span>
                <Link
                  href={`/book?specialist=${sp.id}`}
                  className="font-semibold text-primary hover:underline"
                >
                  Book with {sp.name.split(" ")[0]} →
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 8. FAQs */}
      <section className="border-t border-border/70 bg-secondary/25 py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div data-aos="fade-right" className="space-y-4 lg:col-span-5">
            <Badge
              variant="secondary"
              className="rounded-full bg-white px-3 py-1 text-xs font-medium text-primary"
            >
              Patient Guide
            </Badge>
            <h2 className="font-serif text-3xl font-semibold text-foreground sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Everything you should know before your first hair, scalp, or
              facial visit at Lumea. Have a specific clinical question? Our
              nurse concierge responds within 2 hours.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "rounded-full bg-white px-5 text-xs font-semibold"
                )}
              >
                <HeartHandshake className="mr-1.5 size-3.5" />
                Ask Our Concierge
              </Link>
              <Link
                href="/book"
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "rounded-full px-5 text-xs font-semibold"
                )}
              >
                Book Appointment
              </Link>
            </div>
          </div>

          <div data-aos="fade-left" className="lg:col-span-7">
            <Accordion className="space-y-3">
              {CLINIC_FAQS.map((faq) => (
                <AccordionItem
                  key={faq.id}
                  value={faq.id}
                  className="rounded-2xl border border-border bg-card px-5 shadow-2xs"
                >
                  <AccordionTrigger className="py-4 text-left font-serif text-lg font-semibold text-foreground hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA BANNER */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div
          data-aos="zoom-in-up"
          className="relative overflow-hidden rounded-3xl bg-primary px-6 py-12 text-primary-foreground shadow-lg sm:px-12 sm:py-16"
        >
          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-[#EAD2BA]">
                <Clock className="size-3.5" />
                <span>Same-week evening & weekend slots available</span>
              </div>
              <h2 className="font-serif text-3xl font-semibold text-white sm:text-4xl">
                Ready for Your Healthiest Hair & Most Luminous Skin?
              </h2>
              <p className="text-sm leading-relaxed text-primary-foreground/85 sm:text-base">
                Reserve your treatment or complimentary first-visit diagnostic
                consultation online in under 60 seconds.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/book"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-12 rounded-full bg-[#EAD2BA] px-7 text-sm font-semibold text-[#1C2320] hover:bg-[#DFC1A3]"
                )}
              >
                <CalendarCheck2 className="mr-1.5 size-4" />
                Book Appointment Now
              </Link>
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-12 rounded-full border-white/30 bg-transparent px-6 text-sm font-semibold text-white hover:bg-white/10"
                )}
              >
                Contact Clinic
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

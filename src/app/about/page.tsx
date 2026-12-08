import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  CalendarCheck2,
  CheckCircle2,
  HeartHandshake,
  Microscope,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { cn } from "cn";
import { CLINIC_INFO, SPECIALISTS, TESTIMONIALS } from "@/lib/clinic-data";
import { TestimonialCard } from "@/components/testimonial-card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "About Our Clinic & Specialists",
  description:
    "Meet Lumea's board-certified dermatologists, trichologists, and medical aestheticians. Discover our clinical technology and safety standards in SoHo, NY.",
};

const CLINIC_VALUES = [
  {
    title: "Diagnostics Before Treatment",
    description:
      "We never recommend a procedure without imaging first. 200x scalp trichoscopy and VISIA 3D complexion mapping ensure every protocol is backed by data.",
    icon: Microscope,
  },
  {
    title: "Inclusive Fitzpatrick I–VI Care",
    description:
      "Every laser pulse, peel strength, and microneedling depth is calibrated for melanin-rich, sensitive, and reactive complexions with zero thermal risk.",
    icon: ShieldCheck,
  },
  {
    title: "Unhurried Sanctuary Suites",
    description:
      "We schedule generous appointment buffers inside sound-insulated travertine suites so you feel calm, heard, and never rushed out the door.",
    icon: HeartHandshake,
  },
  {
    title: "Physician-Led Oversight",
    description:
      "Every scalp infusion, laser calibration, and medical facial protocol operates under direct supervision from our Harvard-trained dermatology director.",
    icon: Stethoscope,
  },
];

const MEDICAL_DEVICES = [
  {
    name: "VISIA 3D Complexion & UV Scanner",
    purpose: "Facial & Pigment Mapping",
    detail:
      "Captures sub-surface UV spots, vascular redness, pore depth, and wrinkle scores to quantify your facial progress over time.",
  },
  {
    name: "200x Digital Trichoscopy System",
    purpose: "Scalp & Follicle Analysis",
    detail:
      "Measures hair shaft diameter, follicular unit density per cm², and scalp sebum balance without plucking a single hair.",
  },
  {
    name: "Dual-Wavelength PicoGlow & ClearSilk",
    purpose: "Non-Thermal Precision Laser",
    detail:
      "FDA-cleared picosecond acoustic pigment shattering paired with 1064nm vascular pore refinement for zero-downtime clarity.",
  },
  {
    name: "HydraFacial MD + Healite LED Array",
    purpose: "Barrier Resurfacing & Phototherapy",
    detail:
      "Patented vortex hydro-dermabrasion and medical-grade 633nm/830nm LED wavelengths to accelerate healing and collagen.",
  },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Story */}
      <section className="border-b border-border/70 bg-gradient-to-b from-[#F5F0E8] to-background py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div data-aos="fade-right" className="space-y-6 lg:col-span-6">
            <Badge
              variant="secondary"
              className="rounded-full bg-white px-3.5 py-1 text-xs font-medium text-primary"
            >
              Our Philosophy & Story
            </Badge>
            <h1 className="font-serif text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
              Where Medical Science Meets Architectural Calm.
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground">
              Founded in SoHo by Dr. Elena Vance, Lumea Hair & Facial Clinic was
              created to bridge a frustrating gap: sterile dermatology offices
              that felt rushed, and luxury spas that lacked real clinical
              results.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              Today, our 12-person clinical team integrates regenerative
              trichology, medical facials, and non-ablative laser science inside
              serene private suites—delivering measurable hair growth and
              luminous skin with complete transparency.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/book"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-11 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground"
                )}
              >
                <CalendarCheck2 className="mr-1.5 size-4" />
                Schedule a Consultation
              </Link>
              <Link
                href="/services"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-11 rounded-full bg-white px-6 text-sm font-semibold"
                )}
              >
                Explore Treatments
              </Link>
            </div>
          </div>

          <div data-aos="zoom-in" data-aos-delay="120" className="lg:col-span-6">
            <div className="group relative aspect-[4/3] overflow-hidden rounded-3xl border border-border shadow-lg">
              <Image
                src="/images/hero-clinic.jpg"
                alt="Lumea clinic treatment suite interior in SoHo"
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Clinical Values */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div data-aos="fade-up" className="max-w-2xl">
          <h2 className="font-serif text-3xl font-semibold text-foreground sm:text-4xl">
            The Four Pillars of Lumea Care
          </h2>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Every appointment is guided by strict clinical ethics, gentle
            technique, and genuine long-term results.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CLINIC_VALUES.map((val, idx) => {
            const Icon = val.icon;
            return (
              <Card
                key={val.title}
                data-aos="fade-up"
                data-aos-delay={idx * 90}
                className="border-border/80 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <CardContent className="space-y-3 p-0">
                  <div className="flex size-11 items-center justify-center rounded-2xl bg-secondary text-primary">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-foreground">
                    {val.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {val.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Full Specialists Directory */}
      <section className="border-y border-border/70 bg-secondary/35 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div data-aos="fade-up" className="max-w-2xl">
            <Badge
              variant="secondary"
              className="mb-2 rounded-full bg-white px-3 py-0.5 text-xs font-medium text-primary"
            >
              Our Medical & Aesthetic Team
            </Badge>
            <h2 className="font-serif text-3xl font-semibold text-foreground sm:text-4xl">
              Board-Certified Doctors & Lead Facialists
            </h2>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              Choose your preferred clinician directly when booking, or let our
              intake team match you to the ideal specialist.
            </p>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {SPECIALISTS.map((sp, idx) => (
              <Card
                key={sp.id}
                data-aos="fade-up"
                data-aos-delay={(idx % 2) * 100}
                className="flex flex-col justify-between border-border/80 bg-card p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-7"
              >
                <CardContent className="space-y-5 p-0">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-4">
                      <div
                        className="flex size-16 shrink-0 items-center justify-center rounded-full font-serif text-2xl font-semibold text-white shadow-sm"
                        style={{ backgroundColor: sp.accentColor }}
                      >
                        {sp.initials}
                      </div>
                      <div>
                        <h3 className="font-serif text-2xl font-semibold text-foreground">
                          {sp.name}
                        </h3>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#8C5E3A]">
                          {sp.credentials} · {sp.experienceYears} Years Experience
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-primary">
                          {sp.role}
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {sp.bio}
                  </p>

                  <div className="space-y-2 rounded-2xl bg-secondary/50 p-4 text-xs">
                    <p className="flex items-center gap-2 text-foreground/85">
                      <Award className="size-4 text-primary" />
                      <span>
                        <strong>Training:</strong> {sp.education}
                      </span>
                    </p>
                    <p className="flex items-center gap-2 text-foreground/85">
                      <CheckCircle2 className="size-4 text-primary" />
                      <span>
                        <strong>Languages:</strong> {sp.languages.join(", ")}
                      </span>
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {sp.specialties.map((spec) => (
                      <Badge
                        key={spec}
                        variant="secondary"
                        className="rounded-full px-3 py-1 text-xs font-medium"
                      >
                        {spec}
                      </Badge>
                    ))}
                  </div>
                </CardContent>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
                  <span className="text-xs text-muted-foreground">
                    Accepting new patients
                  </span>
                  <Link
                    href={`/book?specialist=${sp.id}`}
                    className={cn(
                      buttonVariants({ size: "sm" }),
                      "rounded-full px-4 text-xs font-semibold"
                    )}
                  >
                    Book with {sp.name.split(" ")[0]}
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technology & Hygiene */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div data-aos="fade-right" className="space-y-4 lg:col-span-5">
            <Badge
              variant="secondary"
              className="rounded-full px-3 py-1 text-xs font-medium text-primary"
            >
              FDA-Cleared Suite
            </Badge>
            <h2 className="font-serif text-3xl font-semibold text-foreground sm:text-4xl">
              Medical Technology & Hospital-Grade Hygiene
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Every device in our SoHo facility is FDA-cleared, calibrated
              weekly, and operated exclusively by licensed medical and aesthetic
              clinicians.
            </p>
            <div className="space-y-2.5 rounded-2xl border border-border bg-[#F7F3EC] p-5 text-sm">
              <p className="font-semibold text-primary">
                Our Sterility & Safety Pledge
              </p>
              <ul className="space-y-2 text-xs text-foreground/85">
                <li className="flex items-center gap-2">
                  <ShieldCheck className="size-4 text-primary" />
                  100% single-use sterile microneedling & PRP cartridges
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="size-4 text-primary" />
                  Medical HEPA-13 air filtration in every treatment suite
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="size-4 text-primary" />
                  Full allergen & medication screening prior to every session
                </li>
              </ul>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {MEDICAL_DEVICES.map((dev, idx) => (
              <Card
                key={dev.name}
                data-aos="fade-up"
                data-aos-delay={idx * 90}
                className="border-border/80 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <CardContent className="space-y-2.5 p-0">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#8C5E3A]">
                    <Sparkles className="size-3.5" />
                    {dev.purpose}
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-foreground">
                    {dev.name}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {dev.detail}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Patient Testimonials + Stats */}
      <section className="border-t border-border/70 bg-[#F6F2EB] py-16">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-foreground">
                Stories From Our SoHo Clinic
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Verified feedback from hair restoration and facial aesthetics
                clients.
              </p>
            </div>
            <p className="text-sm font-semibold text-primary">
              {CLINIC_INFO.stats[0].value} treatments · {CLINIC_INFO.stats[1].value} avg rating
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.slice(3, 6).map((t, idx) => (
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
      </section>
    </div>
  );
}

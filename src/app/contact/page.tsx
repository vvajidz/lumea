import type { Metadata } from "next";
import Link from "next/link";
import {
  CalendarCheck2,
  Clock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  TrainFront,
} from "lucide-react";
import { cn } from "cn";
import { CLINIC_FAQS, CLINIC_INFO } from "@/lib/clinic-data";
import { ContactForm } from "@/components/contact-form";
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
  title: "Contact & Visit Our SoHo Clinic",
  description:
    "Get in touch with Lumea Hair & Facial Clinic in SoHo, New York. View clinic hours, directions, phone, email, and send a message to our care concierge.",
};

export default function ContactPage() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="border-b border-border/70 bg-gradient-to-b from-[#F5F0E8] to-background py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div data-aos="fade-up" className="max-w-3xl space-y-4">
            <Badge
              variant="secondary"
              className="rounded-full bg-white px-3.5 py-1 text-xs font-medium text-primary"
            >
              Visit or Message Us
            </Badge>
            <h1 className="font-serif text-4xl font-semibold text-foreground sm:text-5xl">
              We&apos;re Here to Guide Your Hair & Skin Journey
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              Visit our sunlit SoHo flagship clinic, call our front desk
              concierge, or send us a question online. Ready to lock in a time?
            </p>
            <div className="pt-1">
              <Link
                href="/book"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-11 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground"
                )}
              >
                <CalendarCheck2 className="mr-1.5 size-4" />
                Book Online Instantly
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Info Cards */}
          <div data-aos="fade-right" className="space-y-6 lg:col-span-5">
            <Card className="border-border/80 bg-[#F6F2EB] p-5 sm:p-6">
              <CardContent className="space-y-5 p-0">
                <h2 className="font-serif text-2xl font-semibold text-foreground">
                  Lumea Flagship Clinic
                </h2>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-primary shadow-2xs">
                      <MapPin className="size-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Address</p>
                      <p className="text-muted-foreground">
                        {CLINIC_INFO.address}
                        <br />
                        {CLINIC_INFO.cityStateZip}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-primary shadow-2xs">
                      <Phone className="size-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">
                        Direct Phone & Text Concierge
                      </p>
                      <p className="text-muted-foreground">{CLINIC_INFO.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-primary shadow-2xs">
                      <Mail className="size-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Email</p>
                      <p className="text-muted-foreground">{CLINIC_INFO.email}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-primary shadow-2xs">
                      <Clock className="size-4" />
                    </div>
                    <div className="w-full">
                      <p className="font-semibold text-foreground">
                        Clinic Hours
                      </p>
                      <div className="mt-1 space-y-1 text-xs text-muted-foreground">
                        {CLINIC_INFO.hours.map((h) => (
                          <div
                            key={h.day}
                            className="flex flex-wrap justify-between gap-x-4 gap-y-0.5 border-b border-border/50 pb-1 last:border-none"
                          >
                            <span>{h.day}</span>
                            <span className="font-medium text-foreground">
                              {h.time}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Directions & Transit */}
            <Card className="border-border/80 bg-card p-6">
              <CardContent className="space-y-4 p-0">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                  <TrainFront className="size-4" />
                  Arrival & Parking
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground">
                  Easy SoHo Access
                </h3>
                <ul className="space-y-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  <li>
                    <strong className="text-foreground">Subway:</strong> 2 mins
                    from Prince St (R/W), 4 mins from Spring St (6) and Canal St
                    (A/C/E).
                  </li>
                  <li>
                    <strong className="text-foreground">Parking:</strong>{" "}
                    Validated garage parking available on Broome St (between
                    Mercer & Greene).
                  </li>
                  <li>
                    <strong className="text-foreground">Suite Entry:</strong>{" "}
                    Take the brass elevator to the 3rd floor sanctuary lobby;
                    complimentary herbal tea awaits upon arrival.
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Urgent Post-Care Support */}
            <div className="flex items-start gap-3 rounded-2xl border border-primary/20 bg-primary/5 p-5">
              <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" />
              <div className="text-xs leading-relaxed text-muted-foreground">
                <p className="font-semibold text-foreground">
                  Post-Treatment Nurse On-Call
                </p>
                <p className="mt-0.5">
                  Recent laser, microneedling, or PRP patients can reach our
                  on-call aesthetic nurse 7 days a week via {CLINIC_INFO.phone}{" "}
                  (ext. 2).
                </p>
              </div>
            </div>
          </div>

          {/* Right: Interactive Form */}
          <div data-aos="fade-left" data-aos-delay="100" className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-t border-border/70 bg-secondary/25 py-14">
        <div data-aos="fade-up" className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-serif text-3xl font-semibold text-foreground">
            Common Questions Before Visiting
          </h2>
          <Accordion className="mt-8 space-y-3">
            {CLINIC_FAQS.slice(0, 4).map((faq) => (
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

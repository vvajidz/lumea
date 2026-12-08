import type { Metadata } from "next";
import { Suspense } from "react";
import { CalendarCheck2, ShieldCheck, Sparkles } from "lucide-react";
import { BookingFlow } from "@/components/booking-flow";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description:
    "Reserve your hair restoration, scalp trichology, medical facial, or laser aesthetic visit online at Lumea Hair & Facial Clinic.",
};

export default function BookPage() {
  return (
    <div className="flex flex-col">
      <section className="border-b border-border/70 bg-gradient-to-b from-[#F5F0E8] to-background py-8 sm:py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div data-aos="fade-up" className="max-w-3xl space-y-3 sm:space-y-4">
            <Badge
              variant="secondary"
              className="rounded-full bg-white px-3 py-1 text-[11px] font-medium text-primary sm:px-3.5 sm:text-xs"
            >
              <Sparkles className="mr-1.5 size-3.5 text-[#B68963]" />
              Online Reservations · SoHo Clinic
            </Badge>
            <h1 className="font-serif text-3xl font-semibold leading-tight text-foreground sm:text-4xl lg:text-5xl">
              Reserve Your Hair or Facial Appointment
            </h1>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Choose your treatment, preferred specialist, and convenient time
              slot. First-time patients automatically receive a complimentary
              diagnostic scalp or skin imaging scan.
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="size-3.5 text-primary" />
                No upfront card charge
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarCheck2 className="size-3.5 text-primary" />
                Free 24h rescheduling
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="size-3.5 text-[#B68963]" />
                Complimentary first-visit scan
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-3.5 py-6 sm:px-6 sm:py-10 lg:px-8 lg:py-14">
        <Suspense
          fallback={
            <div className="rounded-2xl border border-border bg-card p-10 text-center text-sm text-muted-foreground">
              Loading appointment scheduler...
            </div>
          }
        >
          <BookingFlow />
        </Suspense>
      </section>
    </div>
  );
}

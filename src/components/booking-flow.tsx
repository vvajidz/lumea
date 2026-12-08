"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import {
  ArrowDown,
  Calendar,
  CalendarCheck2,
  CheckCircle2,
  Clock,
  Loader2,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { cn } from "cn";
import {
  AVAILABLE_TIME_SLOTS,
  CLINIC_SERVICES,
  SPECIALISTS,
  formatCurrency,
  type ServiceCategory,
} from "@/lib/clinic-data";
import type { BookingRecord } from "@/lib/store";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

const CATEGORY_FILTERS: { id: "all" | ServiceCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "hair", label: "Hair & Scalp" },
  { id: "facial", label: "Medical Facials" },
  { id: "laser", label: "Laser" },
  { id: "package", label: "Packages" },
];

export function BookingFlow() {
  const searchParams = useSearchParams();
  const initialServiceParam = searchParams.get("service");
  const initialSpecialistParam = searchParams.get("specialist");

  const validInitialService = CLINIC_SERVICES.find(
    (s) => s.id === initialServiceParam
  );
  const validInitialSpecialist = SPECIALISTS.find(
    (sp) => sp.id === initialSpecialistParam
  );

  const [categoryFilter, setCategoryFilter] = useState<"all" | ServiceCategory>(
    validInitialService ? validInitialService.category : "all"
  );
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    validInitialService?.id ?? CLINIC_SERVICES[0].id
  );
  const [selectedSpecialistId, setSelectedSpecialistId] = useState<string>(
    validInitialSpecialist?.id ??
      validInitialService?.specialistIds[0] ??
      SPECIALISTS[0].id
  );
  const [appointmentDate, setAppointmentDate] = useState<string>("2026-12-09");
  const [timeSlot, setTimeSlot] = useState<string>(AVAILABLE_TIME_SLOTS[1]);
  const [patientName, setPatientName] = useState("");
  const [patientEmail, setPatientEmail] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [concerns, setConcerns] = useState("");
  const [isFirstVisit, setIsFirstVisit] = useState(true);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] =
    useState<BookingRecord | null>(null);

  const selectedService = useMemo(
    () =>
      CLINIC_SERVICES.find((s) => s.id === selectedServiceId) ??
      CLINIC_SERVICES[0],
    [selectedServiceId]
  );

  const selectedSpecialist = useMemo(
    () =>
      SPECIALISTS.find((sp) => sp.id === selectedSpecialistId) ??
      SPECIALISTS[0],
    [selectedSpecialistId]
  );

  const visibleServices = useMemo(() => {
    if (categoryFilter === "all") return CLINIC_SERVICES;
    return CLINIC_SERVICES.filter((s) => s.category === categoryFilter);
  }, [categoryFilter]);

  function handleSelectService(serviceId: string) {
    setSelectedServiceId(serviceId);
    const svc = CLINIC_SERVICES.find((s) => s.id === serviceId);
    if (svc && !svc.specialistIds.includes(selectedSpecialistId)) {
      setSelectedSpecialistId(svc.specialistIds[0]);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientName,
          patientEmail,
          patientPhone,
          serviceId: selectedService.id,
          specialistId: selectedSpecialist.id,
          appointmentDate,
          timeSlot,
          concerns,
          isFirstVisit,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to complete booking.");
      }
      setConfirmedBooking(data.booking);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to submit appointment."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmedBooking) {
    return (
      <Card className="animate-fade-up-soft mx-auto max-w-2xl border-primary/25 bg-card p-5 shadow-md sm:p-8">
        <CardContent className="space-y-6 p-0 text-center">
          <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm sm:size-16">
            <CheckCircle2 className="size-7 sm:size-8" />
          </div>

          <div className="space-y-2">
            <Badge className="rounded-full bg-[#B68963]/15 px-3 py-1 text-xs font-semibold text-[#8C5E3A]">
              Reference: {confirmedBooking.referenceCode}
            </Badge>
            <h2 className="font-serif text-2xl font-semibold text-foreground sm:text-4xl">
              Your Appointment Request Is Booked
            </h2>
            <p className="mx-auto max-w-lg text-sm text-muted-foreground">
              Thank you,{" "}
              <strong className="text-foreground">
                {confirmedBooking.patientName}
              </strong>
              . Your booking has been logged in our clinical schedule and our
              care team will confirm via email shortly.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-[#F7F3EC] p-4 text-left text-sm sm:p-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  Treatment
                </p>
                <p className="mt-0.5 font-semibold text-foreground">
                  {confirmedBooking.serviceName}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  Specialist
                </p>
                <p className="mt-0.5 font-semibold text-foreground">
                  {confirmedBooking.specialistName}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  Date & Time
                </p>
                <p className="mt-0.5 font-semibold text-foreground">
                  {confirmedBooking.appointmentDate} at{" "}
                  {confirmedBooking.timeSlot}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  Duration & Fee
                </p>
                <p className="mt-0.5 font-semibold text-primary">
                  {confirmedBooking.durationMin} mins ·{" "}
                  {formatCurrency(confirmedBooking.price)}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-stretch justify-center gap-3 pt-2 sm:flex-row sm:items-center">
            <Button
              type="button"
              variant="outline"
              className="h-11 rounded-full sm:h-10"
              onClick={() => {
                setConfirmedBooking(null);
                setConcerns("");
              }}
            >
              Book Another Visit
            </Button>
            <Link
              href="/services"
              className={cn(
                buttonVariants({ variant: "default" }),
                "h-11 justify-center rounded-full px-6 sm:h-10"
              )}
            >
              Back to Services
            </Link>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 lg:space-y-0">
      {/* Mobile & Tablet Quick-Jump Progress Bar + Live Summary Strip (< lg) */}
      <div className="sticky top-17 z-30 rounded-2xl border border-primary/20 bg-card/95 p-3.5 shadow-sm backdrop-blur-md lg:hidden">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-foreground sm:text-sm">
              {selectedService.name}
            </p>
            <p className="truncate text-[11px] text-muted-foreground sm:text-xs">
              {appointmentDate} · {timeSlot} ·{" "}
              <strong className="text-primary">
                {formatCurrency(selectedService.price)}
              </strong>
            </p>
          </div>
          <a
            href="#booking-summary"
            className={cn(
              buttonVariants({ size: "sm" }),
              "h-8 shrink-0 rounded-full bg-primary px-3.5 text-xs font-semibold text-primary-foreground"
            )}
          >
            <span>Review</span>
            <ArrowDown className="ml-1 size-3" />
          </a>
        </div>
        <div className="mt-2.5 grid grid-cols-3 gap-1.5 border-t border-border/60 pt-2 text-center text-[11px] font-medium">
          <a
            href="#step-1"
            className="rounded-lg bg-secondary/70 py-1 text-primary transition-colors hover:bg-secondary"
          >
            1. Treatment
          </a>
          <a
            href="#step-2"
            className="rounded-lg bg-secondary/70 py-1 text-primary transition-colors hover:bg-secondary"
          >
            2. Date & Slot
          </a>
          <a
            href="#step-3"
            className="rounded-lg bg-secondary/70 py-1 text-primary transition-colors hover:bg-secondary"
          >
            3. Details
          </a>
        </div>
      </div>

      <div className="grid gap-6 sm:gap-8 lg:grid-cols-12">
        {/* Left Column: 3-Step Form */}
        <div className="space-y-6 sm:space-y-8 lg:col-span-8">
          {/* Step 1: Select Treatment */}
          <Card
            id="step-1"
            data-aos="fade-up"
            className="scroll-mt-40 border-border/80 bg-card shadow-2xs transition-shadow duration-300 hover:shadow-sm lg:scroll-mt-24"
          >
            <CardHeader className="border-b border-border/60 p-4 pb-4 sm:p-6 sm:pb-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#8C5E3A]">
                    Step 01
                  </p>
                  <CardTitle className="font-serif text-xl font-semibold sm:text-2xl">
                    Select Your Treatment
                  </CardTitle>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {CATEGORY_FILTERS.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCategoryFilter(cat.id)}
                      className={cn(
                        "min-h-8 rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                        categoryFilter === cat.id
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-foreground/80 hover:bg-secondary/80"
                      )}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>
            </CardHeader>

            <CardContent className="grid grid-cols-1 gap-3 p-4 pt-4 sm:grid-cols-2 sm:p-6 sm:pt-5">
              {visibleServices.map((service) => {
                const selected = service.id === selectedService.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => handleSelectService(service.id)}
                    className={cn(
                      "flex flex-col justify-between rounded-2xl border p-3.5 text-left transition-all sm:p-4",
                      selected
                        ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                        : "border-border bg-background hover:border-primary/40"
                    )}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8C5E3A]">
                          {service.categoryLabel}
                        </span>
                        <span className="shrink-0 text-sm font-bold text-primary">
                          {formatCurrency(service.price)}
                        </span>
                      </div>
                      <p className="mt-1 font-serif text-base font-semibold text-foreground sm:text-lg">
                        {service.name}
                      </p>
                      <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                        {service.tagline}
                      </p>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-1.5 text-[11px] text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="size-3" />
                        {service.durationMin} mins
                      </span>
                      <span className="truncate">{service.downtime}</span>
                    </div>
                  </button>
                );
              })}
            </CardContent>
          </Card>

          {/* Step 2: Specialist, Date & Time */}
          <Card
            id="step-2"
            data-aos="fade-up"
            data-aos-delay="80"
            className="scroll-mt-40 border-border/80 bg-card shadow-2xs transition-shadow duration-300 hover:shadow-sm lg:scroll-mt-24"
          >
            <CardHeader className="border-b border-border/60 p-4 pb-4 sm:p-6 sm:pb-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#8C5E3A]">
                Step 02
              </p>
              <CardTitle className="font-serif text-xl font-semibold sm:text-2xl">
                Choose Specialist, Date & Time
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-6 p-4 pt-4 sm:p-6 sm:pt-5">
              {/* Specialist Selector */}
              <div className="space-y-2.5">
                <Label>Preferred Specialist</Label>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {SPECIALISTS.map((sp) => {
                    const isRecommended =
                      selectedService.specialistIds.includes(sp.id);
                    const active = sp.id === selectedSpecialist.id;
                    return (
                      <button
                        key={sp.id}
                        type="button"
                        onClick={() => setSelectedSpecialistId(sp.id)}
                        className={cn(
                          "flex items-center gap-3 rounded-2xl border p-3.5 text-left transition-all",
                          active
                            ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                            : "border-border bg-background hover:border-primary/40"
                        )}
                      >
                        <div
                          className="flex size-10 shrink-0 items-center justify-center rounded-full font-serif text-sm font-semibold text-white"
                          style={{ backgroundColor: sp.accentColor }}
                        >
                          {sp.initials}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <p className="truncate text-sm font-semibold text-foreground">
                              {sp.name}
                            </p>
                            {isRecommended && (
                              <Badge
                                variant="secondary"
                                className="rounded-full px-1.5 py-0 text-[10px] text-primary"
                              >
                                Match
                              </Badge>
                            )}
                          </div>
                          <p className="truncate text-xs text-muted-foreground">
                            {sp.role}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Date + Time (tablet & desktop safe layout) */}
              <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
                <div className="space-y-2 md:col-span-4">
                  <Label htmlFor="booking-date">Preferred Date *</Label>
                  <div className="relative">
                    <Calendar className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="booking-date"
                      type="date"
                      required
                      min="2026-12-08"
                      value={appointmentDate}
                      onChange={(e) => setAppointmentDate(e.target.value)}
                      className="h-11 w-full rounded-xl bg-background pl-10"
                    />
                  </div>
                </div>

                <div className="space-y-2 md:col-span-8">
                  <Label>Select Time Slot *</Label>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {AVAILABLE_TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTimeSlot(slot)}
                        className={cn(
                          "min-h-10 rounded-xl border px-2 py-2.5 text-xs font-medium whitespace-nowrap transition-all",
                          timeSlot === slot
                            ? "border-primary bg-primary text-primary-foreground shadow-2xs"
                            : "border-border bg-background text-foreground hover:border-primary/40"
                        )}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Step 3: Patient Info */}
          <Card
            id="step-3"
            data-aos="fade-up"
            data-aos-delay="120"
            className="scroll-mt-40 border-border/80 bg-card shadow-2xs transition-shadow duration-300 hover:shadow-sm lg:scroll-mt-24"
          >
            <CardHeader className="border-b border-border/60 p-4 pb-4 sm:p-6 sm:pb-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#8C5E3A]">
                Step 03
              </p>
              <CardTitle className="font-serif text-xl font-semibold sm:text-2xl">
                Your Contact & Clinical Notes
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-5 p-4 pt-4 sm:p-6 sm:pt-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="patient-name">Full Name *</Label>
                  <Input
                    id="patient-name"
                    autoComplete="name"
                    required
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="Maya Lin"
                    className="h-11 rounded-xl bg-background"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="patient-email">Email Address *</Label>
                  <Input
                    id="patient-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={patientEmail}
                    onChange={(e) => setPatientEmail(e.target.value)}
                    placeholder="maya@example.com"
                    className="h-11 rounded-xl bg-background"
                  />
                </div>
                <div className="space-y-2 sm:col-span-2 lg:col-span-1">
                  <Label htmlFor="patient-phone">Mobile Phone *</Label>
                  <Input
                    id="patient-phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    placeholder="(212) 555-0199"
                    className="h-11 rounded-xl bg-background"
                  />
                </div>
              </div>

              <div className="flex flex-col items-stretch gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <span className="text-sm font-medium text-foreground">
                  Is this your first visit to Lumea?
                </span>
                <div className="grid grid-cols-1 gap-1.5 rounded-2xl border border-border bg-secondary/50 p-1 sm:inline-flex sm:grid-cols-2 sm:rounded-full">
                  <button
                    type="button"
                    onClick={() => setIsFirstVisit(true)}
                    className={cn(
                      "min-h-9 rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors sm:rounded-full",
                      isFirstVisit
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground"
                    )}
                  >
                    Yes, First Visit (+Free Scan)
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsFirstVisit(false)}
                    className={cn(
                      "min-h-9 rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors sm:rounded-full",
                      !isFirstVisit
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground"
                    )}
                  >
                    Returning Client
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="patient-concerns">
                  Skin / Hair Concerns or Event Dates (Optional)
                </Label>
                <Textarea
                  id="patient-concerns"
                  rows={3}
                  value={concerns}
                  onChange={(e) => setConcerns(e.target.value)}
                  placeholder="Share any areas of focus (e.g., crown thinning, dry cheeks, upcoming wedding date, or sensitivities)..."
                  className="rounded-xl bg-background"
                />
              </div>

              {error && (
                <p className="rounded-xl bg-destructive/10 px-4 py-2.5 text-xs font-medium text-destructive">
                  {error}
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Live Summary Sticky Card */}
        <div
          id="booking-summary"
          data-aos="fade-left"
          data-aos-delay="100"
          className="scroll-mt-40 lg:col-span-4 lg:scroll-mt-24"
        >
          <div className="space-y-4 lg:sticky lg:top-28">
            <Card className="border-primary/20 bg-[#F7F3EC] shadow-sm">
              <CardHeader className="border-b border-border/70 p-4 pb-4 sm:p-6 sm:pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="font-serif text-xl font-semibold text-foreground sm:text-2xl">
                    Appointment Summary
                  </CardTitle>
                  <Sparkles className="size-5 text-[#B68963]" />
                </div>
              </CardHeader>

              <CardContent className="space-y-4 p-4 pt-4 text-sm sm:p-6 sm:pt-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Selected Treatment
                  </p>
                  <p className="mt-1 font-serif text-xl font-semibold text-foreground">
                    {selectedService.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {selectedService.durationMin} minutes ·{" "}
                    {selectedService.downtime}
                  </p>
                </div>

                <Separator />

                {/* 3-col on tablet (sm..md), single stacked list on mobile & narrow desktop sidebar */}
                <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-3 sm:gap-4 lg:grid-cols-1 lg:gap-2.5 lg:text-sm">
                  <div className="flex items-center justify-between gap-2 sm:flex-col sm:items-start lg:flex-row lg:items-center">
                    <span className="flex items-center gap-1.5 text-muted-foreground">
                      <UserCheck className="size-4 text-primary" />
                      Specialist
                    </span>
                    <span className="font-semibold text-foreground">
                      {selectedSpecialist.name}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 sm:flex-col sm:items-start lg:flex-row lg:items-center">
                    <span className="flex items-center gap-1.5 text-muted-foreground">
                      <Calendar className="size-4 text-primary" />
                      Date
                    </span>
                    <span className="font-semibold text-foreground">
                      {appointmentDate}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 sm:flex-col sm:items-start lg:flex-row lg:items-center">
                    <span className="flex items-center gap-1.5 text-muted-foreground">
                      <Clock className="size-4 text-primary" />
                      Time
                    </span>
                    <span className="font-semibold text-foreground">
                      {timeSlot}
                    </span>
                  </div>
                </div>

                {isFirstVisit && (
                  <div className="rounded-xl border border-primary/20 bg-white/80 p-3 text-xs text-primary">
                    <strong>Complimentary Included:</strong> 15-min VISIA Skin
                    or 200x Trichoscopy Scan ($120 value)
                  </div>
                )}

                <Separator />

                <div className="flex items-baseline justify-between">
                  <span className="text-sm font-medium text-muted-foreground">
                    Estimated Clinic Fee
                  </span>
                  <span className="font-serif text-2xl font-bold text-primary sm:text-3xl">
                    {formatCurrency(selectedService.price)}
                  </span>
                </div>
                <p className="text-[11px] text-muted-foreground">
                  No upfront card charge today. Payment is collected at the
                  clinic after your consultation.
                </p>

                <Button
                  type="submit"
                  disabled={submitting}
                  className="h-12 w-full rounded-full bg-primary text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="mr-2 size-4 animate-spin" />
                      Confirming Slot...
                    </>
                  ) : (
                    <>
                      <CalendarCheck2 className="mr-2 size-4" />
                      Confirm Appointment Request
                    </>
                  )}
                </Button>

                <div className="flex items-center justify-center gap-2 pt-1 text-[11px] text-muted-foreground">
                  <ShieldCheck className="size-3.5 text-primary" />
                  <span>Free 24-hour rescheduling or cancellation</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </form>
  );
}

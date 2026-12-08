"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Calendar,
  CalendarPlus,
  CheckCircle2,
  Clock,
  DollarSign,
  Eye,
  Inbox,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  TrendingUp,
  UserCheck,
  XCircle,
} from "lucide-react";
import { cn } from "cn";
import {
  AVAILABLE_TIME_SLOTS,
  CLINIC_SERVICES,
  SPECIALISTS,
  TESTIMONIALS,
  formatCurrency,
  type ServiceCategory,
} from "@/lib/clinic-data";
import type {
  BookingRecord,
  BookingStatus,
  ContactInquiry,
  InquiryStatus,
} from "@/lib/store";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

const STATUS_BADGE_MAP: Record<
  BookingStatus,
  { label: string; className: string }
> = {
  pending: {
    label: "Pending",
    className: "bg-amber-100 text-amber-900 border-amber-200",
  },
  confirmed: {
    label: "Confirmed",
    className: "bg-emerald-100 text-emerald-900 border-emerald-200",
  },
  completed: {
    label: "Completed",
    className: "bg-indigo-100 text-indigo-900 border-indigo-200",
  },
  cancelled: {
    label: "Cancelled",
    className: "bg-rose-100 text-rose-900 border-rose-200",
  },
};

const CATEGORY_COLORS: Record<ServiceCategory, string> = {
  hair: "#233D35",
  facial: "#B68963",
  laser: "#5B7C70",
  package: "#8C5E3A",
};

const CATEGORY_LABELS: Record<ServiceCategory, string> = {
  hair: "Hair & Scalp",
  facial: "Medical Facials",
  laser: "Laser & Aesthetic",
  package: "Signature Packages",
};

export function AdminDashboard() {
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | BookingStatus>("all");
  const [categoryFilter, setCategoryFilter] = useState<"all" | ServiceCategory>(
    "all"
  );

  // Detail / Edit dialog
  const [activeBooking, setActiveBooking] = useState<BookingRecord | null>(
    null
  );
  const [editStatus, setEditStatus] = useState<BookingStatus>("confirmed");
  const [editDate, setEditDate] = useState("");
  const [editSlot, setEditSlot] = useState("");
  const [editSpecialistId, setEditSpecialistId] = useState("");
  const [editAdminNotes, setEditAdminNotes] = useState("");
  const [savingEdit, setSavingEdit] = useState(false);

  // New Walk-in Booking dialog
  const [newModalOpen, setNewModalOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newServiceId, setNewServiceId] = useState(CLINIC_SERVICES[0].id);
  const [newSpecialistId, setNewSpecialistId] = useState(SPECIALISTS[0].id);
  const [newDate, setNewDate] = useState("2026-12-09");
  const [newSlot, setNewSlot] = useState(AVAILABLE_TIME_SLOTS[2]);
  const [newConcerns, setNewConcerns] = useState("");
  const [creatingBooking, setCreatingBooking] = useState(false);

  const loadAllData = useCallback(async () => {
    setRefreshing(true);
    try {
      const [bRes, iRes] = await Promise.all([
        fetch("/api/bookings", { cache: "no-store" }),
        fetch("/api/inquiries", { cache: "no-store" }),
      ]);
      if (bRes.ok) {
        const bJson = await bRes.json();
        setBookings(bJson.bookings ?? []);
      }
      if (iRes.ok) {
        const iJson = await iRes.json();
        setInquiries(iJson.inquiries ?? []);
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    let ignore = false;
    async function init() {
      try {
        const [bRes, iRes] = await Promise.all([
          fetch("/api/bookings", { cache: "no-store" }),
          fetch("/api/inquiries", { cache: "no-store" }),
        ]);
        if (ignore) return;
        if (bRes.ok) {
          const bJson = await bRes.json();
          setBookings(bJson.bookings ?? []);
        }
        if (iRes.ok) {
          const iJson = await iRes.json();
          setInquiries(iJson.inquiries ?? []);
        }
      } finally {
        if (!ignore) {
          setNewDate(new Date().toISOString().split("T")[0]);
          setLoading(false);
        }
      }
    }
    void init();
    return () => {
      ignore = true;
    };
  }, []);

  // Metrics
  const stats = useMemo(() => {
    const total = bookings.length;
    const pending = bookings.filter((b) => b.status === "pending").length;
    const confirmed = bookings.filter((b) => b.status === "confirmed").length;
    const completed = bookings.filter((b) => b.status === "completed").length;
    const activeRevenue = bookings
      .filter((b) => b.status === "confirmed" || b.status === "completed")
      .reduce((acc, b) => acc + b.price, 0);
    const pipelineRevenue = bookings
      .filter((b) => b.status === "pending")
      .reduce((acc, b) => acc + b.price, 0);
    const newInquiries = inquiries.filter((i) => i.status === "new").length;
    return {
      total,
      pending,
      confirmed,
      completed,
      activeRevenue,
      pipelineRevenue,
      newInquiries,
    };
  }, [bookings, inquiries]);

  // Category Breakdown
  const categoryBreakdown = useMemo(() => {
    const cats: ServiceCategory[] = ["hair", "facial", "laser", "package"];
    const totalActive = bookings.filter((b) => b.status !== "cancelled");
    const maxRevenue = Math.max(
      1,
      ...cats.map((c) =>
        totalActive
          .filter((b) => b.category === c)
          .reduce((s, b) => s + b.price, 0)
      )
    );
    return cats.map((c) => {
      const items = totalActive.filter((b) => b.category === c);
      const revenue = items.reduce((s, b) => s + b.price, 0);
      return {
        category: c,
        label: CATEGORY_LABELS[c],
        color: CATEGORY_COLORS[c],
        count: items.length,
        revenue,
        pct: Math.round((revenue / maxRevenue) * 100),
      };
    });
  }, [bookings]);

  // Specialist Schedule Load
  const specialistLoad = useMemo(() => {
    return SPECIALISTS.map((sp) => {
      const items = bookings.filter(
        (b) => b.specialistId === sp.id && b.status !== "cancelled"
      );
      const revenue = items.reduce((s, b) => s + b.price, 0);
      return {
        ...sp,
        bookingCount: items.length,
        revenue,
      };
    });
  }, [bookings]);

  // Filtered Bookings
  const filteredBookings = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return bookings.filter((b) => {
      if (statusFilter !== "all" && b.status !== statusFilter) return false;
      if (categoryFilter !== "all" && b.category !== categoryFilter)
        return false;
      if (!q) return true;
      const hay = `${b.referenceCode} ${b.patientName} ${b.patientEmail} ${b.patientPhone} ${b.serviceName} ${b.specialistName}`.toLowerCase();
      return hay.includes(q);
    });
  }, [bookings, searchQuery, statusFilter, categoryFilter]);

  function openDetails(booking: BookingRecord) {
    setActiveBooking(booking);
    setEditStatus(booking.status);
    setEditDate(booking.appointmentDate);
    setEditSlot(booking.timeSlot);
    setEditSpecialistId(booking.specialistId);
    setEditAdminNotes(booking.adminNotes ?? "");
  }

  async function quickUpdateStatus(id: string, status: BookingStatus) {
    const res = await fetch(`/api/bookings/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const { booking } = await res.json();
      setBookings((prev) => prev.map((b) => (b.id === id ? booking : b)));
    }
  }

  async function handleSaveEdit(e: React.FormEvent) {
    e.preventDefault();
    if (!activeBooking) return;
    setSavingEdit(true);
    try {
      const res = await fetch(`/api/bookings/${activeBooking.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: editStatus,
          appointmentDate: editDate,
          timeSlot: editSlot,
          specialistId: editSpecialistId,
          adminNotes: editAdminNotes,
        }),
      });
      if (res.ok) {
        const { booking } = await res.json();
        setBookings((prev) =>
          prev.map((b) => (b.id === booking.id ? booking : b))
        );
        setActiveBooking(null);
      }
    } finally {
      setSavingEdit(false);
    }
  }

  async function handleDeleteBooking(id: string) {
    const res = await fetch(`/api/bookings/${id}`, { method: "DELETE" });
    if (res.ok) {
      setBookings((prev) => prev.filter((b) => b.id !== id));
      if (activeBooking?.id === id) setActiveBooking(null);
    }
  }

  async function handleCreateManualBooking(e: React.FormEvent) {
    e.preventDefault();
    setCreatingBooking(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientName: newName,
          patientEmail: newEmail,
          patientPhone: newPhone,
          serviceId: newServiceId,
          specialistId: newSpecialistId,
          appointmentDate: newDate,
          timeSlot: newSlot,
          concerns: newConcerns,
          status: "confirmed",
          isFirstVisit: true,
        }),
      });
      if (res.ok) {
        const { booking } = await res.json();
        setBookings((prev) => [booking, ...prev]);
        setNewModalOpen(false);
        setNewName("");
        setNewEmail("");
        setNewPhone("");
        setNewConcerns("");
      }
    } finally {
      setCreatingBooking(false);
    }
  }

  async function handleInquiryStatus(id: string, status: InquiryStatus) {
    const res = await fetch(`/api/inquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const { inquiry } = await res.json();
      setInquiries((prev) => prev.map((i) => (i.id === id ? inquiry : i)));
    }
  }

  async function handleDeleteInquiry(id: string) {
    const res = await fetch(`/api/inquiries/${id}`, { method: "DELETE" });
    if (res.ok) {
      setInquiries((prev) => prev.filter((i) => i.id !== id));
    }
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Admin Header */}
      <div className="animate-fade-up-soft flex flex-col justify-between gap-4 rounded-3xl border border-border bg-card p-6 shadow-2xs sm:flex-row sm:items-center">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Badge className="rounded-full bg-primary/10 px-3 py-0.5 text-xs font-semibold text-primary">
              <ShieldCheck className="mr-1 size-3.5" />
              Clinic Operations Console
            </Badge>
            <span className="text-xs text-muted-foreground">
              SoHo Flagship · Dr. Elena Vance, Director
            </span>
          </div>
          <h1 className="font-serif text-3xl font-semibold text-foreground sm:text-4xl">
            Lumea Admin Dashboard
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage patient appointments, confirm bookings, monitor treatment
            revenue, and respond to client inquiries.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => loadAllData()}
            disabled={refreshing}
            className="h-10 rounded-full px-4"
          >
            <RefreshCw
              className={cn("mr-1.5 size-4", refreshing && "animate-spin")}
            />
            Refresh
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={() => setNewModalOpen(true)}
            className="h-10 rounded-full bg-primary px-5 text-xs font-semibold text-primary-foreground"
          >
            <CalendarPlus className="mr-1.5 size-4" />
            Add Walk-In Booking
          </Button>
        </div>
      </div>

      {/* KPI Metrics Grid */}
      <div className="animate-fade-up-soft grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-border/80 bg-card">
          <CardContent className="flex items-start justify-between p-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Total Bookings
              </p>
              <p className="mt-2 font-serif text-3xl font-bold text-foreground">
                {stats.total}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {stats.confirmed} confirmed · {stats.completed} completed
              </p>
            </div>
            <div className="flex size-10 items-center justify-center rounded-2xl bg-secondary text-primary">
              <Calendar className="size-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-amber-200/80 bg-amber-50/40">
          <CardContent className="flex items-start justify-between p-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-amber-900/75">
                Pending Approval
              </p>
              <p className="mt-2 font-serif text-3xl font-bold text-amber-900">
                {stats.pending}
              </p>
              <p className="mt-1 text-xs text-amber-800/80">
                {formatCurrency(stats.pipelineRevenue)} awaiting confirmation
              </p>
            </div>
            <div className="flex size-10 items-center justify-center rounded-2xl bg-amber-100 text-amber-800">
              <Clock className="size-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/80 bg-card">
          <CardContent className="flex items-start justify-between p-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Confirmed Revenue
              </p>
              <p className="mt-2 font-serif text-3xl font-bold text-primary">
                {formatCurrency(stats.activeRevenue)}
              </p>
              <p className="mt-1 flex items-center gap-1 text-xs text-emerald-700">
                <TrendingUp className="size-3.5" />
                Across hair, facial & laser visits
              </p>
            </div>
            <div className="flex size-10 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-800">
              <DollarSign className="size-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/80 bg-card">
          <CardContent className="flex items-start justify-between p-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Client Inquiries
              </p>
              <p className="mt-2 font-serif text-3xl font-bold text-foreground">
                {inquiries.length}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {stats.newInquiries} unread concierge messages
              </p>
            </div>
            <div className="flex size-10 items-center justify-center rounded-2xl bg-secondary text-primary">
              <MessageSquare className="size-5" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Visual Analytics Row */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Revenue & Bookings by Category */}
        <Card className="border-border/80 bg-card lg:col-span-7">
          <CardHeader className="pb-3">
            <CardTitle className="font-serif text-2xl font-semibold">
              Revenue by Treatment Department
            </CardTitle>
            <CardDescription>
              Active (non-cancelled) bookings distribution across Lumea clinics
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {categoryBreakdown.map((item) => (
              <div key={item.category} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="font-medium text-foreground">
                    {item.label}{" "}
                    <span className="text-xs text-muted-foreground">
                      ({item.count} bookings)
                    </span>
                  </span>
                  <span className="font-semibold text-primary">
                    {formatCurrency(item.revenue)}
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-secondary">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.max(item.pct, item.count > 0 ? 8 : 0)}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Specialist Workload */}
        <Card className="border-border/80 bg-card lg:col-span-5">
          <CardHeader className="pb-3">
            <CardTitle className="font-serif text-2xl font-semibold">
              Specialist Schedule Load
            </CardTitle>
            <CardDescription>
              Active appointments assigned per clinician
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {specialistLoad.map((sp) => (
              <div
                key={sp.id}
                className="flex items-center justify-between rounded-2xl border border-border/70 bg-background p-3"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="flex size-9 shrink-0 items-center justify-center rounded-full font-serif text-xs font-semibold text-white"
                    style={{ backgroundColor: sp.accentColor }}
                  >
                    {sp.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {sp.name}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      {sp.credentials}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-primary">
                    {sp.bookingCount} visits
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    {formatCurrency(sp.revenue)}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Main Management Tabs */}
      <Tabs defaultValue="bookings" className="space-y-4">
        <TabsList className="flex h-auto! w-full flex-wrap justify-start gap-1.5 rounded-2xl bg-secondary/70 p-1.5 sm:w-fit">
          <TabsTrigger
            value="bookings"
            className="flex-none rounded-xl px-3.5 py-2 text-xs sm:px-4 sm:text-sm"
          >
            Bookings ({bookings.length})
          </TabsTrigger>
          <TabsTrigger
            value="inquiries"
            className="flex-none rounded-xl px-3.5 py-2 text-xs sm:px-4 sm:text-sm"
          >
            Customer Inquiries ({inquiries.length})
            {stats.newInquiries > 0 && (
              <span className="ml-1.5 inline-flex size-5 items-center justify-center rounded-full bg-primary text-[11px] text-primary-foreground">
                {stats.newInquiries}
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger
            value="catalog"
            className="flex-none rounded-xl px-3.5 py-2 text-xs sm:px-4 sm:text-sm"
          >
            Services & Reviews
          </TabsTrigger>
        </TabsList>

        {/* TAB 1: BOOKINGS TABLE */}
        <TabsContent value="bookings">
          <Card className="border-border/80 bg-card shadow-2xs">
            <CardHeader className="space-y-4 border-b border-border/60 pb-5">
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                <div>
                  <CardTitle className="font-serif text-2xl font-semibold">
                    Patient Appointments
                  </CardTitle>
                  <CardDescription>
                    Confirm incoming online bookings, mark visits completed, or
                    reschedule slots.
                  </CardDescription>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="relative w-full sm:w-64">
                    <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search patient, LUM-code..."
                      className="h-9 rounded-full bg-background pl-9 text-xs"
                    />
                  </div>
                  <Select
                    value={categoryFilter}
                    onValueChange={(val) =>
                      setCategoryFilter((val as "all" | ServiceCategory) || "all")
                    }
                  >
                    <SelectTrigger className="h-9 w-full rounded-full bg-background text-xs sm:w-44">
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Departments</SelectItem>
                      <SelectItem value="hair">Hair & Scalp</SelectItem>
                      <SelectItem value="facial">Medical Facials</SelectItem>
                      <SelectItem value="laser">Laser & Aesthetic</SelectItem>
                      <SelectItem value="package">Packages</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Status Filter Pills */}
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    "all",
                    "pending",
                    "confirmed",
                    "completed",
                    "cancelled",
                  ] as const
                ).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={cn(
                      "rounded-full border px-3.5 py-1 text-xs font-medium capitalize transition-colors",
                      statusFilter === st
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {st === "all" ? `All (${bookings.length})` : st}
                  </button>
                ))}
              </div>
            </CardHeader>

            <CardContent className="p-0">
              {loading ? (
                <div className="flex items-center justify-center gap-2 py-16 text-sm text-muted-foreground">
                  <Loader2 className="size-4 animate-spin" />
                  Loading clinic schedule...
                </div>
              ) : filteredBookings.length === 0 ? (
                <div className="py-16 text-center text-sm text-muted-foreground">
                  No bookings match the current filters.
                </div>
              ) : (
                <>
                  {/* Mobile Card List (< md) */}
                  <div className="divide-y divide-border/70 md:hidden">
                    {filteredBookings.map((b) => {
                      const badge = STATUS_BADGE_MAP[b.status];
                      return (
                        <div key={b.id} className="space-y-3 p-4">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-xs font-semibold text-primary">
                                  {b.referenceCode}
                                </span>
                                {b.isFirstVisit && (
                                  <Badge
                                    variant="secondary"
                                    className="rounded-full px-1.5 py-0 text-[10px] text-primary"
                                  >
                                    New
                                  </Badge>
                                )}
                              </div>
                              <p className="mt-0.5 text-base font-semibold text-foreground">
                                {b.patientName}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {b.patientPhone}
                              </p>
                            </div>
                            <span
                              className={cn(
                                "inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
                                badge.className
                              )}
                            >
                              {badge.label}
                            </span>
                          </div>

                          <div className="grid grid-cols-2 gap-2 rounded-xl bg-secondary/45 p-3 text-xs">
                            <div>
                              <p className="text-muted-foreground">Treatment</p>
                              <p className="font-medium text-foreground">
                                {b.serviceName}
                              </p>
                              <p className="text-primary font-semibold">
                                {formatCurrency(b.price)} · {b.durationMin}m
                              </p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">Schedule</p>
                              <p className="font-medium text-foreground">
                                {b.appointmentDate}
                              </p>
                              <p className="text-muted-foreground">
                                {b.timeSlot} · {b.specialistName}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            {b.status === "pending" && (
                              <Button
                                type="button"
                                size="xs"
                                variant="outline"
                                onClick={() =>
                                  quickUpdateStatus(b.id, "confirmed")
                                }
                                className="h-8 rounded-full border-emerald-300 px-3 text-emerald-800 hover:bg-emerald-50"
                              >
                                <CheckCircle2 className="mr-1 size-3.5" />
                                Confirm
                              </Button>
                            )}
                            {b.status === "confirmed" && (
                              <Button
                                type="button"
                                size="xs"
                                variant="outline"
                                onClick={() =>
                                  quickUpdateStatus(b.id, "completed")
                                }
                                className="h-8 rounded-full border-indigo-300 px-3 text-indigo-800 hover:bg-indigo-50"
                              >
                                <UserCheck className="mr-1 size-3.5" />
                                Complete
                              </Button>
                            )}
                            <Button
                              type="button"
                              size="xs"
                              variant="outline"
                              onClick={() => openDetails(b)}
                              className="h-8 rounded-full px-3"
                            >
                              <Eye className="mr-1 size-3.5" />
                              Details / Edit
                            </Button>
                            {b.status !== "cancelled" &&
                              b.status !== "completed" && (
                                <Button
                                  type="button"
                                  size="xs"
                                  variant="ghost"
                                  onClick={() =>
                                    quickUpdateStatus(b.id, "cancelled")
                                  }
                                  className="h-8 rounded-full px-2.5 text-rose-700 hover:bg-rose-50"
                                >
                                  <XCircle className="mr-1 size-3.5" />
                                  Cancel
                                </Button>
                              )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Desktop & Tablet Table View (md+) */}
                  <div className="hidden overflow-x-auto md:block">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-secondary/35">
                          <TableHead>Ref</TableHead>
                          <TableHead>Patient</TableHead>
                          <TableHead>Treatment</TableHead>
                          <TableHead>Specialist</TableHead>
                          <TableHead>Date & Slot</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredBookings.map((b) => {
                          const badge = STATUS_BADGE_MAP[b.status];
                          return (
                            <TableRow key={b.id} className="hover:bg-secondary/20">
                              <TableCell className="font-mono text-xs font-semibold text-primary">
                                {b.referenceCode}
                              </TableCell>
                              <TableCell>
                                <div className="space-y-0.5">
                                  <div className="flex items-center gap-1.5">
                                    <span className="font-medium text-foreground">
                                      {b.patientName}
                                    </span>
                                    {b.isFirstVisit && (
                                      <Badge
                                        variant="secondary"
                                        className="rounded-full px-1.5 py-0 text-[10px] text-primary"
                                      >
                                        New
                                      </Badge>
                                    )}
                                  </div>
                                  <p className="text-xs text-muted-foreground">
                                    {b.patientPhone}
                                  </p>
                                </div>
                              </TableCell>
                              <TableCell>
                                <div className="space-y-0.5">
                                  <p className="font-medium text-foreground">
                                    {b.serviceName}
                                  </p>
                                  <p className="text-xs text-muted-foreground">
                                    {formatCurrency(b.price)} · {b.durationMin}m
                                  </p>
                                </div>
                              </TableCell>
                              <TableCell className="text-xs font-medium text-foreground/90">
                                {b.specialistName}
                              </TableCell>
                              <TableCell>
                                <div className="text-xs">
                                  <p className="font-medium text-foreground">
                                    {b.appointmentDate}
                                  </p>
                                  <p className="text-muted-foreground">
                                    {b.timeSlot}
                                  </p>
                                </div>
                              </TableCell>
                              <TableCell>
                                <span
                                  className={cn(
                                    "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
                                    badge.className
                                  )}
                                >
                                  {badge.label}
                                </span>
                              </TableCell>
                              <TableCell className="text-right">
                                <div className="flex items-center justify-end gap-1">
                                  {b.status === "pending" && (
                                    <Button
                                      type="button"
                                      size="xs"
                                      variant="outline"
                                      title="Confirm appointment"
                                      onClick={() =>
                                        quickUpdateStatus(b.id, "confirmed")
                                      }
                                      className="rounded-full border-emerald-300 text-emerald-800 hover:bg-emerald-50"
                                    >
                                      <CheckCircle2 className="mr-1 size-3" />
                                      Confirm
                                    </Button>
                                  )}
                                  {b.status === "confirmed" && (
                                    <Button
                                      type="button"
                                      size="xs"
                                      variant="outline"
                                      title="Mark completed"
                                      onClick={() =>
                                        quickUpdateStatus(b.id, "completed")
                                      }
                                      className="rounded-full border-indigo-300 text-indigo-800 hover:bg-indigo-50"
                                    >
                                      <UserCheck className="mr-1 size-3" />
                                      Complete
                                    </Button>
                                  )}
                                  <Button
                                    type="button"
                                    size="icon-xs"
                                    variant="ghost"
                                    title="Inspect & Edit"
                                    onClick={() => openDetails(b)}
                                  >
                                    <Eye className="size-3.5" />
                                  </Button>
                                  {b.status !== "cancelled" &&
                                    b.status !== "completed" && (
                                      <Button
                                        type="button"
                                        size="icon-xs"
                                        variant="ghost"
                                        title="Cancel booking"
                                        onClick={() =>
                                          quickUpdateStatus(b.id, "cancelled")
                                        }
                                        className="text-rose-700 hover:bg-rose-50"
                                      >
                                        <XCircle className="size-3.5" />
                                      </Button>
                                    )}
                                </div>
                              </TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* TAB 2: CUSTOMER INQUIRIES */}
        <TabsContent value="inquiries">
          <Card className="border-border/80 bg-card shadow-2xs">
            <CardHeader className="border-b border-border/60">
              <CardTitle className="font-serif text-2xl font-semibold">
                Contact Page Inquiries
              </CardTitle>
              <CardDescription>
                Messages submitted by prospective clients through the Contact
                page.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 pt-6">
              {inquiries.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-2 py-12 text-sm text-muted-foreground">
                  <Inbox className="size-8 opacity-40" />
                  No customer inquiries yet.
                </div>
              ) : (
                inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-background p-5 sm:flex-row sm:items-start"
                  >
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-serif text-xl font-semibold text-foreground">
                          {inq.name}
                        </span>
                        <Badge
                          variant="secondary"
                          className="rounded-full text-xs"
                        >
                          {inq.topic}
                        </Badge>
                        <Badge
                          className={cn(
                            "rounded-full text-xs capitalize",
                            inq.status === "new"
                              ? "bg-amber-100 text-amber-900"
                              : inq.status === "replied"
                                ? "bg-emerald-100 text-emerald-900"
                                : "bg-muted text-muted-foreground"
                          )}
                        >
                          {inq.status}
                        </Badge>
                      </div>
                      <p className="text-sm leading-relaxed text-foreground/85">
                        {inq.message}
                      </p>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Mail className="size-3.5" />
                          {inq.email}
                        </span>
                        <span className="flex items-center gap-1">
                          <Phone className="size-3.5" />
                          {inq.phone}
                        </span>
                        <span>
                          {new Date(inq.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-wrap gap-2">
                      {inq.status !== "replied" && (
                        <Button
                          type="button"
                          size="xs"
                          variant="outline"
                          className="rounded-full"
                          onClick={() => handleInquiryStatus(inq.id, "replied")}
                        >
                          Mark Replied
                        </Button>
                      )}
                      {inq.status !== "archived" && (
                        <Button
                          type="button"
                          size="xs"
                          variant="ghost"
                          className="rounded-full"
                          onClick={() =>
                            handleInquiryStatus(inq.id, "archived")
                          }
                        >
                          Archive
                        </Button>
                      )}
                      <Button
                        type="button"
                        size="icon-xs"
                        variant="ghost"
                        className="text-destructive"
                        onClick={() => handleDeleteInquiry(inq.id)}
                        title="Delete inquiry"
                      >
                        <Trash2 className="size-3.5" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* TAB 3: SERVICES & TESTIMONIALS OVERVIEW */}
        <TabsContent value="catalog">
          <div className="grid gap-6 lg:grid-cols-12">
            <Card className="border-border/80 bg-card lg:col-span-7">
              <CardHeader className="flex flex-row items-center justify-between border-b border-border/60">
                <div>
                  <CardTitle className="font-serif text-2xl font-semibold">
                    Active Service Menu ({CLINIC_SERVICES.length})
                  </CardTitle>
                  <CardDescription>
                    Current treatments, durations, and published pricing
                  </CardDescription>
                </div>
                <Link
                  href="/services"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "rounded-full text-xs"
                  )}
                >
                  View Public Page
                </Link>
              </CardHeader>
              <CardContent className="divide-y divide-border/60 p-0">
                {CLINIC_SERVICES.map((svc) => {
                  const count = bookings.filter(
                    (b) => b.serviceId === svc.id && b.status !== "cancelled"
                  ).length;
                  return (
                    <div
                      key={svc.id}
                      className="flex items-center justify-between px-6 py-3.5 text-sm"
                    >
                      <div>
                        <p className="font-medium text-foreground">
                          {svc.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {svc.categoryLabel} · {svc.durationMin} mins
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-primary">
                          {formatCurrency(svc.price)}
                        </p>
                        <p className="text-[11px] text-muted-foreground">
                          {count} active bookings
                        </p>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            <Card className="border-border/80 bg-card lg:col-span-5">
              <CardHeader className="border-b border-border/60">
                <CardTitle className="font-serif text-2xl font-semibold">
                  Published Testimonials ({TESTIMONIALS.length})
                </CardTitle>
                <CardDescription>
                  Verified client stories displayed across Home, Services & About
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 pt-5">
                {TESTIMONIALS.map((t) => (
                  <div
                    key={t.id}
                    className="rounded-2xl border border-border/70 bg-background p-4 text-xs"
                  >
                    <div className="flex items-center justify-between font-semibold text-foreground">
                      <span>{t.patientName}</span>
                      <span className="text-[#B68963]">★ {t.rating}.0</span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-primary">
                      {t.treatment} · {t.visitDate}
                    </p>
                    <p className="mt-2 line-clamp-2 text-muted-foreground">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* INSPECT / EDIT BOOKING DIALOG */}
      <Dialog
        open={Boolean(activeBooking)}
        onOpenChange={(open) => {
          if (!open) setActiveBooking(null);
        }}
      >
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          {activeBooking && (
            <form onSubmit={handleSaveEdit} className="space-y-4">
              <DialogHeader>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="font-mono text-xs">
                    {activeBooking.referenceCode}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {activeBooking.serviceName}
                  </span>
                </div>
                <DialogTitle className="font-serif text-2xl">
                  {activeBooking.patientName}
                </DialogTitle>
                <DialogDescription>
                  {activeBooking.patientEmail} · {activeBooking.patientPhone}
                </DialogDescription>
              </DialogHeader>

              {activeBooking.concerns && (
                <div className="rounded-xl bg-secondary/60 p-3 text-xs">
                  <p className="font-semibold text-foreground">
                    Patient Concerns:
                  </p>
                  <p className="mt-0.5 text-muted-foreground">
                    {activeBooking.concerns}
                  </p>
                </div>
              )}

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Appointment Status</Label>
                  <Select
                    value={editStatus}
                    onValueChange={(val) => {
                      if (val) setEditStatus(val as BookingStatus);
                    }}
                  >
                    <SelectTrigger className="w-full bg-background">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="confirmed">Confirmed</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label>Assigned Specialist</Label>
                  <Select
                    value={editSpecialistId}
                    onValueChange={(val) => {
                      if (val) setEditSpecialistId(val);
                    }}
                  >
                    <SelectTrigger className="w-full bg-background">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {SPECIALISTS.map((sp) => (
                        <SelectItem key={sp.id} value={sp.id}>
                          {sp.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="edit-date">Date</Label>
                  <Input
                    id="edit-date"
                    type="date"
                    value={editDate}
                    onChange={(e) => setEditDate(e.target.value)}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label>Time Slot</Label>
                  <Select
                    value={editSlot}
                    onValueChange={(val) => {
                      if (val) setEditSlot(val);
                    }}
                  >
                    <SelectTrigger className="w-full bg-background">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {AVAILABLE_TIME_SLOTS.map((slot) => (
                        <SelectItem key={slot} value={slot}>
                          {slot}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="edit-admin-notes">
                  Internal Clinical / Front Desk Notes
                </Label>
                <Textarea
                  id="edit-admin-notes"
                  rows={3}
                  value={editAdminNotes}
                  onChange={(e) => setEditAdminNotes(e.target.value)}
                  placeholder="Room assignment, allergy check, booster preference..."
                />
              </div>

              <DialogFooter className="justify-between sm:justify-between">
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDeleteBooking(activeBooking.id)}
                >
                  <Trash2 className="mr-1.5 size-3.5" />
                  Delete
                </Button>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setActiveBooking(null)}
                  >
                    Close
                  </Button>
                  <Button type="submit" size="sm" disabled={savingEdit}>
                    {savingEdit ? "Saving..." : "Save Changes"}
                  </Button>
                </div>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>

      {/* ADD WALK-IN BOOKING DIALOG */}
      <Dialog open={newModalOpen} onOpenChange={setNewModalOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          <form onSubmit={handleCreateManualBooking} className="space-y-4">
            <DialogHeader>
              <DialogTitle className="font-serif text-2xl">
                Add Walk-In / Phone Booking
              </DialogTitle>
              <DialogDescription>
                Immediately confirms an appointment onto the clinic schedule.
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="walkin-name">Patient Name *</Label>
                <Input
                  id="walkin-name"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Jordan Taylor"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="walkin-phone">Phone *</Label>
                <Input
                  id="walkin-phone"
                  required
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
                  placeholder="(212) 555-0150"
                />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="walkin-email">Email *</Label>
                <Input
                  id="walkin-email"
                  type="email"
                  required
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  placeholder="jordan@example.com"
                />
              </div>

              <div className="space-y-1.5">
                <Label>Treatment</Label>
                <Select
                  value={newServiceId}
                  onValueChange={(val) => {
                    if (val) setNewServiceId(val);
                  }}
                >
                  <SelectTrigger className="w-full bg-background">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CLINIC_SERVICES.map((svc) => (
                      <SelectItem key={svc.id} value={svc.id}>
                        {svc.name} ({formatCurrency(svc.price)})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label>Specialist</Label>
                <Select
                  value={newSpecialistId}
                  onValueChange={(val) => {
                    if (val) setNewSpecialistId(val);
                  }}
                >
                  <SelectTrigger className="w-full bg-background">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {SPECIALISTS.map((sp) => (
                      <SelectItem key={sp.id} value={sp.id}>
                        {sp.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="walkin-date">Date *</Label>
                <Input
                  id="walkin-date"
                  type="date"
                  required
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <Label>Time Slot</Label>
                <Select
                  value={newSlot}
                  onValueChange={(val) => {
                    if (val) setNewSlot(val);
                  }}
                >
                  <SelectTrigger className="w-full bg-background">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {AVAILABLE_TIME_SLOTS.map((slot) => (
                      <SelectItem key={slot} value={slot}>
                        {slot}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="walkin-notes">Clinical Notes (Optional)</Label>
              <Textarea
                id="walkin-notes"
                rows={2}
                value={newConcerns}
                onChange={(e) => setNewConcerns(e.target.value)}
                placeholder="Booked by phone concierge..."
              />
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setNewModalOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={creatingBooking}>
                {creatingBooking ? "Creating..." : "Create Confirmed Booking"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

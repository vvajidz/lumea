"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CalendarCheck2, Menu, ShieldCheck, Sparkles } from "lucide-react";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteNavbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/75 bg-background/90 backdrop-blur-md">
      {/* Subtle Top Clinic Strip */}
      <div className="hidden border-b border-border/50 bg-primary text-primary-foreground sm:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 text-xs tracking-wide">
          <p className="flex items-center gap-2 text-primary-foreground/90">
            <Sparkles className="size-3.5 text-[#D8B493]" />
            <span>
              Complimentary 200x Trichoscopy & VISIA Skin Analysis with your first visit
            </span>
          </p>
          <div className="flex items-center gap-5 text-primary-foreground/85">
            <span>SoHo, NYC · (212) 555-0194</span>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 font-medium text-[#E5C9AE] transition-colors hover:text-white"
            >
              <ShieldCheck className="size-3.5" />
              Admin Portal
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3.5 sm:h-18 sm:gap-4 sm:px-6 lg:px-8">
        {/* Left: Brand */}
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-2.5 focus:outline-none sm:gap-3"
        >
          <div className="flex size-9 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-primary text-primary-foreground shadow-xs transition-transform duration-200 group-hover:scale-105 sm:size-10">
            <span className="font-serif text-lg font-semibold tracking-tight sm:text-xl">
              L
            </span>
          </div>
          <div className="flex min-w-0 flex-col">
            <span className="font-serif text-xl font-semibold leading-none tracking-tight text-foreground sm:text-2xl">
              Lumea
            </span>
            <span className="mt-0.5 truncate text-[9px] font-medium uppercase tracking-[0.16em] text-muted-foreground sm:text-[10px] sm:tracking-[0.2em]">
              Hair & Facial Clinic
            </span>
          </div>
        </Link>

        {/* Center: Navigation Links */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-full px-3.5 py-2 text-sm font-medium transition-colors lg:px-4",
                  active
                    ? "bg-secondary text-primary font-semibold"
                    : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                )}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/admin"
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium transition-colors lg:px-4",
              pathname.startsWith("/admin")
                ? "bg-secondary text-primary font-semibold"
                : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
            )}
          >
            <ShieldCheck className="size-3.5" />
            Admin
          </Link>
        </nav>

        {/* Right Corner: Customer Booking Button + Mobile Drawer */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <Link
            href="/book"
            className={cn(
              buttonVariants({ size: "lg" }),
              "animate-pulse-ring h-9 rounded-full bg-primary px-3.5 text-xs font-semibold text-primary-foreground shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-md active:translate-y-0 sm:h-10 sm:px-5 sm:text-sm"
            )}
          >
            <CalendarCheck2 className="size-3.5 sm:size-4" />
            <span className="sm:hidden">Book</span>
            <span className="hidden sm:inline">Book Appointment</span>
          </Link>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              className={cn(
                buttonVariants({ variant: "outline", size: "icon" }),
                "size-9 rounded-full md:hidden sm:size-10"
              )}
              aria-label="Open navigation menu"
            >
              <Menu className="size-4 sm:size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-80 bg-background">
              <SheetHeader className="border-b border-border pb-4 text-left">
                <SheetTitle className="font-serif text-2xl">
                  Lumea Clinic
                </SheetTitle>
                <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  Hair & Facial Aesthetics
                </p>
              </SheetHeader>
              <div className="flex flex-col gap-2 px-4 py-4">
                {NAV_LINKS.map((link) => {
                  const active =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "rounded-xl px-4 py-3 text-base font-medium transition-colors",
                        active
                          ? "bg-secondary text-primary font-semibold"
                          : "text-foreground/80 hover:bg-secondary/60"
                      )}
                    >
                      {link.label}
                    </Link>
                  );
                })}
                <Link
                  href="/admin"
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center gap-2 rounded-xl px-4 py-3 text-base font-medium transition-colors",
                    pathname.startsWith("/admin")
                      ? "bg-secondary text-primary font-semibold"
                      : "text-foreground/80 hover:bg-secondary/60"
                  )}
                >
                  <ShieldCheck className="size-4" />
                  Admin Dashboard
                </Link>
                <div className="mt-4 border-t border-border pt-4">
                  <Link
                    href="/book"
                    onClick={() => setOpen(false)}
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "w-full h-11 rounded-full justify-center"
                    )}
                  >
                    <CalendarCheck2 className="size-4" />
                    Book Appointment
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

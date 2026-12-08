import Link from "next/link";
import {
  Clock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { CLINIC_INFO } from "@/lib/clinic-data";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-[#1C2C26] text-[#EFEAE2]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white">
                <span className="font-serif text-xl font-semibold">L</span>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-white">
                  Lumea
                </p>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#C8B9A6]">
                  Hair & Facial Clinic
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#CFC8BE]">
              Where board-certified dermatology and clinical trichology meet
              restorative aesthetic care. Every protocol is personalized to your
              follicle and skin biology.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-[#E5C9AE]">
              <Sparkles className="size-3.5" />
              <span>FDA-Cleared Devices · Medical Director Oversight</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-white">
              Explore Clinic
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#CFC8BE]">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="transition-colors hover:text-white"
                >
                  Hair & Facial Services
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-white"
                >
                  About Our Specialists
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-white"
                >
                  Contact & Directions
                </Link>
              </li>
              <li>
                <Link
                  href="/book"
                  className="font-medium text-[#E5C9AE] transition-colors hover:text-white"
                >
                  Book an Appointment →
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-xs text-[#B6C2BC] transition-colors hover:text-white"
                >
                  <ShieldCheck className="size-3.5" />
                  Clinic Admin Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Treatments */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-white">
              Signature Treatments
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#CFC8BE]">
              <li>
                <Link
                  href="/book?service=prp-hair-revival"
                  className="transition-colors hover:text-white"
                >
                  PRP Hair Follicle Revival
                </Link>
              </li>
              <li>
                <Link
                  href="/book?service=exosome-scalp-regen"
                  className="transition-colors hover:text-white"
                >
                  Exosome Scalp Regeneration
                </Link>
              </li>
              <li>
                <Link
                  href="/book?service=lumea-hydrafacial-md"
                  className="transition-colors hover:text-white"
                >
                  Lumea Signature HydraFacial MD
                </Link>
              </li>
              <li>
                <Link
                  href="/book?service=glass-skin-microneedling"
                  className="transition-colors hover:text-white"
                >
                  Glass Skin Microneedling + Exosomes
                </Link>
              </li>
              <li>
                <Link
                  href="/book?service=total-crown-glow-ritual"
                  className="transition-colors hover:text-white"
                >
                  Total Crown & Glow Ritual
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-semibold text-white">
              Visit Lumea SoHo
            </h3>
            <ul className="space-y-3 text-sm text-[#CFC8BE]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-[#D8B493]" />
                <span>
                  {CLINIC_INFO.address}
                  <br />
                  {CLINIC_INFO.cityStateZip}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="size-4 shrink-0 text-[#D8B493]" />
                <span>{CLINIC_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="size-4 shrink-0 text-[#D8B493]" />
                <span>{CLINIC_INFO.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 size-4 shrink-0 text-[#D8B493]" />
                <div className="space-y-0.5 text-xs">
                  {CLINIC_INFO.hours.map((h) => (
                    <p key={h.day}>
                      <span className="text-white/90">{h.day}:</span> {h.time}
                    </p>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#A5B1AB] sm:flex-row">
          <p>
            © 2026 Lumea Hair & Facial Clinic. All rights reserved.
          </p>
          <p>
            Board-Certified Dermatology & Trichology · SoHo, New York
          </p>
        </div>
      </div>
    </footer>
  );
}

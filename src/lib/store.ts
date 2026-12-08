import { promises as fs } from "fs";
import path from "path";
import { CLINIC_SERVICES, SPECIALISTS, type ServiceCategory } from "./clinic-data";

export type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled";
export type InquiryStatus = "new" | "replied" | "archived";

export interface BookingRecord {
  id: string;
  referenceCode: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  serviceId: string;
  serviceName: string;
  category: ServiceCategory;
  price: number;
  durationMin: number;
  specialistId: string;
  specialistName: string;
  appointmentDate: string; // YYYY-MM-DD
  timeSlot: string;
  status: BookingStatus;
  concerns?: string;
  adminNotes?: string;
  isFirstVisit: boolean;
  createdAt: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
  status: InquiryStatus;
  createdAt: string;
}

interface ClinicDatabase {
  bookings: BookingRecord[];
  inquiries: ContactInquiry[];
}

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "clinic-db.json");

const INITIAL_BOOKINGS: BookingRecord[] = [
  {
    id: "bk-1001",
    referenceCode: "LUM-4821",
    patientName: "Claire Beaumont",
    patientEmail: "claire.beaumont@example.com",
    patientPhone: "(212) 555-0142",
    serviceId: "lumea-hydrafacial-md",
    serviceName: "Lumea Signature HydraFacial MD",
    category: "facial",
    price: 245,
    durationMin: 50,
    specialistId: "sora-takahashi",
    specialistName: "Sora Takahashi",
    appointmentDate: "2026-12-08",
    timeSlot: "11:30 AM",
    status: "confirmed",
    concerns: "Dry winter barrier & mild T-zone congestion before holiday gala.",
    adminNotes: "Prefers fragrance-free peptide booster.",
    isFirstVisit: false,
    createdAt: "2026-12-05T14:20:00.000Z",
  },
  {
    id: "bk-1002",
    referenceCode: "LUM-4822",
    patientName: "Ethan Sterling",
    patientEmail: "ethan.sterling@example.com",
    patientPhone: "(917) 555-0188",
    serviceId: "prp-hair-revival",
    serviceName: "PRP Hair Follicle Revival",
    category: "hair",
    price: 420,
    durationMin: 60,
    specialistId: "dr-marcus-thorne",
    specialistName: "Dr. Marcus Thorne",
    appointmentDate: "2026-12-08",
    timeSlot: "02:15 PM",
    status: "confirmed",
    concerns: "Session 2 of 3 for crown thinning. Zero sensitivity last visit.",
    adminNotes: "Compare 200x trichoscopy baseline from Nov 10.",
    isFirstVisit: false,
    createdAt: "2026-12-04T09:15:00.000Z",
  },
  {
    id: "bk-1003",
    referenceCode: "LUM-4823",
    patientName: "Anya Sharma",
    patientEmail: "anya.sharma@example.com",
    patientPhone: "(646) 555-0131",
    serviceId: "exosome-scalp-regen",
    serviceName: "Exosome Scalp Regeneration",
    category: "hair",
    price: 780,
    durationMin: 75,
    specialistId: "dr-marcus-thorne",
    specialistName: "Dr. Marcus Thorne",
    appointmentDate: "2026-12-09",
    timeSlot: "10:30 AM",
    status: "pending",
    concerns: "Postpartum temple shedding over the past 5 months; looking for gentle regrowth.",
    adminNotes: "New patient—schedule 15m trichoscopy imaging first.",
    isFirstVisit: true,
    createdAt: "2026-12-07T18:40:00.000Z",
  },
  {
    id: "bk-1004",
    referenceCode: "LUM-4824",
    patientName: "Olivia Chen",
    patientEmail: "olivia.chen@example.com",
    patientPhone: "(212) 555-0176",
    serviceId: "total-crown-glow-ritual",
    serviceName: "Total Crown & Glow Ritual",
    category: "package",
    price: 390,
    durationMin: 105,
    specialistId: "sora-takahashi",
    specialistName: "Sora Takahashi",
    appointmentDate: "2026-12-09",
    timeSlot: "01:00 PM",
    status: "pending",
    concerns: "Bridal shower weekend—want luminous skin and bouncy scalp volume.",
    adminNotes: "Reserve Sanctuary Suite A.",
    isFirstVisit: true,
    createdAt: "2026-12-08T08:10:00.000Z",
  },
  {
    id: "bk-1005",
    referenceCode: "LUM-4825",
    patientName: "Marcus Bell",
    patientEmail: "marcus.bell@example.com",
    patientPhone: "(347) 555-0192",
    serviceId: "hydrascalp-detox",
    serviceName: "HydraScalp Detox & Trichology",
    category: "hair",
    price: 210,
    durationMin: 45,
    specialistId: "nadia-al-mansoor",
    specialistName: "Nadia Al-Mansoor",
    appointmentDate: "2026-12-10",
    timeSlot: "04:45 PM",
    status: "confirmed",
    concerns: "Dry winter scalp flaking and styling product buildup.",
    isFirstVisit: true,
    createdAt: "2026-12-06T16:05:00.000Z",
  },
  {
    id: "bk-1006",
    referenceCode: "LUM-4826",
    patientName: "Isabella Rossi",
    patientEmail: "isabella.rossi@example.com",
    patientPhone: "(212) 555-0164",
    serviceId: "glass-skin-microneedling",
    serviceName: "Glass Skin Microneedling + Exosomes",
    category: "facial",
    price: 460,
    durationMin: 60,
    specialistId: "dr-elena-vance",
    specialistName: "Dr. Elena Vance",
    appointmentDate: "2026-12-11",
    timeSlot: "11:30 AM",
    status: "confirmed",
    concerns: "Mild acne scarring on cheeks and fine texture.",
    adminNotes: "Apply topical numbing 25 mins prior.",
    isFirstVisit: false,
    createdAt: "2026-12-03T11:30:00.000Z",
  },
  {
    id: "bk-1007",
    referenceCode: "LUM-4827",
    patientName: "Noah Goldstein",
    patientEmail: "noah.g@example.com",
    patientPhone: "(917) 555-0119",
    serviceId: "picoglow-pigment-laser",
    serviceName: "PicoGlow Pigment & Tone Laser",
    category: "laser",
    price: 380,
    durationMin: 45,
    specialistId: "dr-elena-vance",
    specialistName: "Dr. Elena Vance",
    appointmentDate: "2026-12-07",
    timeSlot: "03:30 PM",
    status: "completed",
    concerns: "Sun spots on temples and cheeks.",
    adminNotes: "Completed session 2; SPF 50 kit dispensed.",
    isFirstVisit: false,
    createdAt: "2026-12-01T10:00:00.000Z",
  },
  {
    id: "bk-1008",
    referenceCode: "LUM-4828",
    patientName: "Priya Nair",
    patientEmail: "priya.nair@example.com",
    patientPhone: "(646) 555-0155",
    serviceId: "bio-revitalization-peel",
    serviceName: "Bio-Revitalization Glass Peel",
    category: "facial",
    price: 290,
    durationMin: 40,
    specialistId: "nadia-al-mansoor",
    specialistName: "Nadia Al-Mansoor",
    appointmentDate: "2026-12-06",
    timeSlot: "01:00 PM",
    status: "completed",
    concerns: "Uneven skin tone without peeling downtime.",
    adminNotes: "Great response; follow-up scheduled in 14 days.",
    isFirstVisit: true,
    createdAt: "2026-11-29T15:45:00.000Z",
  },
  {
    id: "bk-1009",
    referenceCode: "LUM-4829",
    patientName: "Liam O'Connor",
    patientEmail: "liam.oconnor@example.com",
    patientPhone: "(212) 555-0123",
    serviceId: "lllt-laser-hair",
    serviceName: "Low-Level Laser Density Therapy",
    category: "hair",
    price: 165,
    durationMin: 35,
    specialistId: "dr-marcus-thorne",
    specialistName: "Dr. Marcus Thorne",
    appointmentDate: "2026-12-05",
    timeSlot: "06:00 PM",
    status: "completed",
    concerns: "Weekly laser hair density maintenance.",
    isFirstVisit: false,
    createdAt: "2026-11-28T13:10:00.000Z",
  },
  {
    id: "bk-1010",
    referenceCode: "LUM-4830",
    patientName: "Zoe Gallagher",
    patientEmail: "zoe.gallagher@example.com",
    patientPhone: "(917) 555-0171",
    serviceId: "clearsilk-pore-laser",
    serviceName: "ClearSilk Vascular & Pore Refinement",
    category: "laser",
    price: 320,
    durationMin: 40,
    specialistId: "nadia-al-mansoor",
    specialistName: "Nadia Al-Mansoor",
    appointmentDate: "2026-12-04",
    timeSlot: "02:15 PM",
    status: "cancelled",
    concerns: "Mild rosacea redness around nose.",
    adminNotes: "Patient travelling—will rebook next week.",
    isFirstVisit: true,
    createdAt: "2026-11-27T12:00:00.000Z",
  },
  {
    id: "bk-1011",
    referenceCode: "LUM-4831",
    patientName: "Victoria Hayes",
    patientEmail: "victoria.hayes@example.com",
    patientPhone: "(212) 555-0198",
    serviceId: "bridal-radiance-plan",
    serviceName: "Bridal & Red-Carpet Radiance Plan",
    category: "package",
    price: 680,
    durationMin: 90,
    specialistId: "dr-elena-vance",
    specialistName: "Dr. Elena Vance",
    appointmentDate: "2026-12-12",
    timeSlot: "10:30 AM",
    status: "confirmed",
    concerns: "New Year's Eve wedding preparation—visit 1 of 2.",
    adminNotes: "VIP bridal welcome kit prepared.",
    isFirstVisit: true,
    createdAt: "2026-12-06T09:30:00.000Z",
  },
  {
    id: "bk-1012",
    referenceCode: "LUM-4832",
    patientName: "Hannah Park",
    patientEmail: "hannah.park@example.com",
    patientPhone: "(646) 555-0144",
    serviceId: "oxygen-dome-led-facial",
    serviceName: "Oxygen Dome & LED Phototherapy",
    category: "facial",
    price: 195,
    durationMin: 55,
    specialistId: "sora-takahashi",
    specialistName: "Sora Takahashi",
    appointmentDate: "2026-12-03",
    timeSlot: "04:45 PM",
    status: "completed",
    concerns: "Post-flight skin dehydration.",
    isFirstVisit: false,
    createdAt: "2026-11-26T17:15:00.000Z",
  },
];

const INITIAL_INQUIRIES: ContactInquiry[] = [
  {
    id: "inq-201",
    name: "Elena Rostova",
    email: "elena.r@example.com",
    phone: "(212) 555-0137",
    topic: "Hair Restoration Consultation",
    message: "Hi, I'm interested in comparing PRP vs Exosome therapy for widening part density. Do you offer bloodwork review during the first consult?",
    status: "new",
    createdAt: "2026-12-08T09:15:00.000Z",
  },
  {
    id: "inq-202",
    name: "Devon Brooks",
    email: "devon.brooks@example.com",
    phone: "(917) 555-0182",
    topic: "Bridal & Group Packages",
    message: "Looking to book the Total Crown & Glow Ritual for myself and my fiancé the week of December 20th. Can we book side-by-side suites?",
    status: "new",
    createdAt: "2026-12-07T19:45:00.000Z",
  },
  {
    id: "inq-203",
    name: "Sienna Vance-Miller",
    email: "sienna.vm@example.com",
    phone: "(646) 555-0109",
    topic: "Sensitive Skin & Lasers",
    message: "I have mild rosacea and wanted to confirm whether ClearSilk or Oxygen Dome Facial is better to start with before winter travel.",
    status: "replied",
    createdAt: "2026-12-06T11:20:00.000Z",
  },
];

async function ensureDatabase(): Promise<ClinicDatabase> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const raw = await fs.readFile(DB_PATH, "utf-8");
    const parsed = JSON.parse(raw) as ClinicDatabase;
    return {
      bookings: Array.isArray(parsed.bookings) ? parsed.bookings : INITIAL_BOOKINGS,
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : INITIAL_INQUIRIES,
    };
  } catch {
    const initial: ClinicDatabase = {
      bookings: INITIAL_BOOKINGS,
      inquiries: INITIAL_INQUIRIES,
    };
    try {
      await fs.mkdir(DATA_DIR, { recursive: true });
      await fs.writeFile(DB_PATH, JSON.stringify(initial, null, 2), "utf-8");
    } catch {
      // Fallback gracefully if filesystem is read-only
    }
    return initial;
  }
}

async function saveDatabase(db: ClinicDatabase): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DB_PATH, JSON.stringify(db, null, 2), "utf-8");
}

export async function listBookings(): Promise<BookingRecord[]> {
  const db = await ensureDatabase();
  return [...db.bookings].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
}

export async function createBooking(input: {
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  serviceId: string;
  specialistId?: string;
  appointmentDate: string;
  timeSlot: string;
  concerns?: string;
  isFirstVisit?: boolean;
  status?: BookingStatus;
  adminNotes?: string;
}): Promise<BookingRecord> {
  const db = await ensureDatabase();
  const service = CLINIC_SERVICES.find((s) => s.id === input.serviceId) ?? CLINIC_SERVICES[0];
  const specialist =
    SPECIALISTS.find((sp) => sp.id === input.specialistId) ??
    SPECIALISTS.find((sp) => service.specialistIds.includes(sp.id)) ??
    SPECIALISTS[0];

  const randNum = Math.floor(1000 + Math.random() * 9000);
  const newBooking: BookingRecord = {
    id: `bk-${Date.now()}`,
    referenceCode: `LUM-${randNum}`,
    patientName: input.patientName.trim(),
    patientEmail: input.patientEmail.trim(),
    patientPhone: input.patientPhone.trim(),
    serviceId: service.id,
    serviceName: service.name,
    category: service.category,
    price: service.price,
    durationMin: service.durationMin,
    specialistId: specialist.id,
    specialistName: specialist.name,
    appointmentDate: input.appointmentDate,
    timeSlot: input.timeSlot,
    status: input.status ?? "pending",
    concerns: input.concerns?.trim() || undefined,
    adminNotes: input.adminNotes?.trim() || undefined,
    isFirstVisit: input.isFirstVisit ?? true,
    createdAt: new Date().toISOString(),
  };

  db.bookings.unshift(newBooking);
  await saveDatabase(db);
  return newBooking;
}

export async function updateBooking(
  id: string,
  updates: Partial<
    Pick<
      BookingRecord,
      "status" | "appointmentDate" | "timeSlot" | "specialistId" | "specialistName" | "adminNotes"
    >
  >
): Promise<BookingRecord | null> {
  const db = await ensureDatabase();
  const index = db.bookings.findIndex((b) => b.id === id);
  if (index === -1) return null;

  const existing = db.bookings[index];
  let specialistName = updates.specialistName ?? existing.specialistName;
  if (updates.specialistId) {
    const sp = SPECIALISTS.find((s) => s.id === updates.specialistId);
    if (sp) specialistName = sp.name;
  }

  const updated: BookingRecord = {
    ...existing,
    ...updates,
    specialistName,
  };
  db.bookings[index] = updated;
  await saveDatabase(db);
  return updated;
}

export async function deleteBooking(id: string): Promise<boolean> {
  const db = await ensureDatabase();
  const next = db.bookings.filter((b) => b.id !== id);
  if (next.length === db.bookings.length) return false;
  db.bookings = next;
  await saveDatabase(db);
  return true;
}

export async function listInquiries(): Promise<ContactInquiry[]> {
  const db = await ensureDatabase();
  return [...db.inquiries].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
}

export async function createInquiry(input: {
  name: string;
  email: string;
  phone?: string;
  topic: string;
  message: string;
}): Promise<ContactInquiry> {
  const db = await ensureDatabase();
  const inquiry: ContactInquiry = {
    id: `inq-${Date.now()}`,
    name: input.name.trim(),
    email: input.email.trim(),
    phone: input.phone?.trim() || "Not provided",
    topic: input.topic.trim() || "General Inquiry",
    message: input.message.trim(),
    status: "new",
    createdAt: new Date().toISOString(),
  };
  db.inquiries.unshift(inquiry);
  await saveDatabase(db);
  return inquiry;
}

export async function updateInquiry(
  id: string,
  status: InquiryStatus
): Promise<ContactInquiry | null> {
  const db = await ensureDatabase();
  const index = db.inquiries.findIndex((inq) => inq.id === id);
  if (index === -1) return null;
  db.inquiries[index] = { ...db.inquiries[index], status };
  await saveDatabase(db);
  return db.inquiries[index];
}

export async function deleteInquiry(id: string): Promise<boolean> {
  const db = await ensureDatabase();
  const next = db.inquiries.filter((inq) => inq.id !== id);
  if (next.length === db.inquiries.length) return false;
  db.inquiries = next;
  await saveDatabase(db);
  return true;
}

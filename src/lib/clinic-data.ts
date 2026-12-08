export type ServiceCategory = "hair" | "facial" | "laser" | "package";

export interface ClinicService {
  id: string;
  slug: string;
  name: string;
  category: ServiceCategory;
  categoryLabel: string;
  tagline: string;
  description: string;
  durationMin: number;
  price: number;
  originalPrice?: number;
  downtime: string;
  recommendedSessions: string;
  idealFor: string[];
  benefits: string[];
  popular?: boolean;
  specialistIds: string[];
}

export interface Specialist {
  id: string;
  name: string;
  credentials: string;
  role: string;
  experienceYears: number;
  education: string;
  bio: string;
  specialties: string[];
  languages: string[];
  initials: string;
  accentColor: string;
}

export interface Testimonial {
  id: string;
  patientName: string;
  patientLocation: string;
  treatment: string;
  category: ServiceCategory;
  rating: number;
  quote: string;
  outcome: string;
  visitDate: string;
  verified: boolean;
}

export interface FAQItem {
  id: string;
  category: "booking" | "hair" | "facial" | "safety";
  question: string;
  answer: string;
}

export const CLINIC_INFO = {
  name: "Lumea",
  fullName: "Lumea Hair & Facial Clinic",
  tagline: "Clinical Trichology & Bespoke Facial Aesthetics",
  address: "480 Mercer Avenue, Suite 300",
  cityStateZip: "SoHo, New York, NY 10013",
  phone: "(212) 555-0194",
  email: "care@lumeaclinic.com",
  hours: [
    { day: "Monday – Friday", time: "9:00 AM – 7:30 PM" },
    { day: "Saturday", time: "9:30 AM – 6:00 PM" },
    { day: "Sunday", time: "10:00 AM – 4:00 PM" },
  ],
  stats: [
    { label: "Verified Treatments", value: "18,400+" },
    { label: "Client Rating", value: "4.96 / 5" },
    { label: "Board-Certified Team", value: "12 Specialists" },
    { label: "FDA-Cleared Tech", value: "100% Medical-Grade" },
  ],
};

export const SPECIALISTS: Specialist[] = [
  {
    id: "dr-elena-vance",
    name: "Dr. Elena Vance",
    credentials: "MD, FAAD",
    role: "Medical Director & Board-Certified Dermatologist",
    experienceYears: 14,
    education: "Harvard Medical School · Mount Sinai Residency",
    bio: "Dr. Vance founded Lumea to unite evidence-based dermatology with calm, restorative patient care. She pioneers combination protocols pairing regenerative facial microneedling with targeted pigment lasers.",
    specialties: ["Exosome Skin Therapy", "PicoGlow Laser", "Melasma Protocols", "Glass Skin Microneedling"],
    languages: ["English", "French"],
    initials: "EV",
    accentColor: "#233D35",
  },
  {
    id: "dr-marcus-thorne",
    name: "Dr. Marcus Thorne",
    credentials: "MD, FISHRS",
    role: "Lead Trichologist & Hair Restoration Physician",
    experienceYears: 11,
    education: "Johns Hopkins University · International Hair Society Fellow",
    bio: "A dedicated scalp and follicle specialist, Dr. Thorne utilizes high-magnification digital trichoscopy to diagnose root causes of thinning before crafting autologous PRP and exosome restoration plans.",
    specialties: ["PRP Follicle Revival", "Exosome Scalp Therapy", "Trichoscopy Diagnostics", "LLLT Density"],
    languages: ["English", "Spanish"],
    initials: "MT",
    accentColor: "#5B7C70",
  },
  {
    id: "sora-takahashi",
    name: "Sora Takahashi",
    credentials: "LE, CLT",
    role: "Lead Medical Aesthetician & Facialist",
    experienceYears: 9,
    education: "CIDESCO International Diploma · Tokyo & NYC Clinical Training",
    bio: "Known for her signature lymphatic sculpting and barrier-first philosophy, Sora delivers glass-skin facials tailored to sensitive, dehydrated, and acne-prone complexions with zero irritation.",
    specialties: ["Lumea HydraFacial MD", "Oxygen Dome Facial", "Lymphatic Drainage", "Barrier Repair"],
    languages: ["English", "Japanese"],
    initials: "ST",
    accentColor: "#B68963",
  },
  {
    id: "nadia-al-mansoor",
    name: "Nadia Al-Mansoor",
    credentials: "MSN, NP-C",
    role: "Aesthetic Nurse Practitioner",
    experienceYears: 8,
    education: "Columbia University School of Nursing",
    bio: "Nadia oversees custom bio-revitalization peels, vascular laser refinement, and combined scalp-and-skin bridal radiance journeys, ensuring gentle precision and transparent post-care guidance.",
    specialties: ["Bio-Revitalization Peel", "ClearSilk Laser", "HydraScalp Detox", "Bridal Glow Plans"],
    languages: ["English", "Arabic"],
    initials: "NA",
    accentColor: "#7E9689",
  },
];

export const CLINIC_SERVICES: ClinicService[] = [
  {
    id: "prp-hair-revival",
    slug: "prp-hair-revival",
    name: "PRP Hair Follicle Revival",
    category: "hair",
    categoryLabel: "Hair & Scalp",
    tagline: "Autologous platelet growth factors to awaken dormant follicles.",
    description:
      "Using double-spin medical centrifugation, we isolate a high concentration of your body's natural growth factors and deliver them precisely into thinning scalp zones under chilled air comfort.",
    durationMin: 60,
    price: 420,
    downtime: "Minimal (24h mild tenderness)",
    recommendedSessions: "3–4 monthly sessions",
    idealFor: ["Early-to-moderate thinning", "Postpartum shedding", "Widening part line", "Weak hair shaft"],
    benefits: [
      "Increases measurable hair shaft diameter and density",
      "Prolongs the active anagen growth phase naturally",
      "100% autologous—zero synthetic drugs or harsh chemicals",
    ],
    popular: true,
    specialistIds: ["dr-marcus-thorne", "dr-elena-vance"],
  },
  {
    id: "exosome-scalp-regen",
    slug: "exosome-scalp-regen",
    name: "Exosome Scalp Regeneration",
    category: "hair",
    categoryLabel: "Hair & Scalp",
    tagline: "Next-generation cellular signaling for dense, resilient hair growth.",
    description:
      "A potent sterile exosome complex rich in messenger peptides, amino acids, and coenzymes infused via micro-channeling to rapidly calm scalp inflammation and reactivate follicular stem cells.",
    durationMin: 75,
    price: 780,
    downtime: "Zero to 12 hours redness",
    recommendedSessions: "1–2 sessions every 6 months",
    idealFor: ["Stubborn androgenetic thinning", "Receding hairline", "Crown density loss", "Slow responders"],
    benefits: [
      "Over 5x higher growth-factor signaling potency than standard PRP",
      "Reduces scalp micro-inflammation and oxidative stress",
      "Visible reduction in daily shedding within 4–6 weeks",
    ],
    popular: true,
    specialistIds: ["dr-marcus-thorne", "dr-elena-vance"],
  },
  {
    id: "hydrascalp-detox",
    slug: "hydrascalp-detox",
    name: "HydraScalp Detox & Trichology",
    category: "hair",
    categoryLabel: "Hair & Scalp",
    tagline: "Deep ultrasonic follicle purification and peptide oxygenation.",
    description:
      "Think of it as a luxury medical facial for your scalp. Includes digital trichoscopy mapping, vortex salicylic exfoliation to clear sebum plugs, high-frequency oxygenation, and copper-peptide infusion.",
    durationMin: 45,
    price: 210,
    downtime: "Zero downtime",
    recommendedSessions: "Monthly maintenance",
    idealFor: ["Flaky or oily scalp", "Product buildup", "Itchy scalp", "Dull, weighed-down roots"],
    benefits: [
      "Unclogs congested hair follicles for healthier emergence",
      "Balances scalp microbiome and hydration levels",
      "Includes before-and-after 200x digital scalp imaging",
    ],
    specialistIds: ["dr-marcus-thorne", "nadia-al-mansoor"],
  },
  {
    id: "lllt-laser-hair",
    slug: "lllt-laser-hair",
    name: "Low-Level Laser Density Therapy",
    category: "hair",
    categoryLabel: "Hair & Scalp",
    tagline: "Painless 650nm medical photobiomodulation for stronger roots.",
    description:
      "Clinical cold-laser dome therapy stimulates cellular ATP production inside hair bulbs, boosting capillary blood flow and energizing weakened follicles while you relax in our private lounge.",
    durationMin: 35,
    price: 165,
    downtime: "Zero downtime",
    recommendedSessions: "Weekly or bi-weekly",
    idealFor: ["Diffuse shedding", "Post-PRP support", "Stress-related hair fall", "Sensitive scalps"],
    benefits: [
      "Non-invasive, warming, and completely painless",
      "Enhances nutrient delivery to the dermal papilla",
      "Pairs seamlessly with PRP or Exosome sessions",
    ],
    specialistIds: ["dr-marcus-thorne", "sora-takahashi"],
  },
  {
    id: "lumea-hydrafacial-md",
    slug: "lumea-hydrafacial-md",
    name: "Lumea Signature HydraFacial MD",
    category: "facial",
    categoryLabel: "Medical Facials",
    tagline: "Vortex cleansing, painless extractions, and glass-skin hydration.",
    description:
      "Our flagship 5-step medical facial pairs lymphatic sculpting massage with patented vortex hydro-dermabrasion, gentle glycolic-salicylic resurfacing, hyaluronic peptides, and red LED therapy.",
    durationMin: 50,
    price: 245,
    downtime: "Zero downtime (instant glow)",
    recommendedSessions: "Every 4 weeks",
    idealFor: ["Congested pores", "Dehydrated skin", "Dullness", "Pre-event luminosity"],
    benefits: [
      "Instant clarity and visibly refined pore appearance",
      "Plumps fine dehydration lines with medical-grade peptides",
      "Safe for sensitive, reactive, and pregnancy-safe protocols",
    ],
    popular: true,
    specialistIds: ["sora-takahashi", "nadia-al-mansoor"],
  },
  {
    id: "glass-skin-microneedling",
    slug: "glass-skin-microneedling",
    name: "Glass Skin Microneedling + Exosomes",
    category: "facial",
    categoryLabel: "Medical Facials",
    tagline: "Precision collagen remodeling supercharged with regenerative exosomes.",
    description:
      "FDA-cleared SkinPen precision micro-channeling stimulates fresh Type I & III collagen while topical regenerative exosomes cut recovery time in half and dramatically smooth acne scars and texture.",
    durationMin: 60,
    price: 460,
    downtime: "24–48h mild pinkness",
    recommendedSessions: "Series of 3 sessions",
    idealFor: ["Acne scarring", "Enlarged pores", "Fine lines", "Loss of firmness"],
    benefits: [
      "Rebuilds dermal density and tightens skin architecture",
      "Topical exosomes calm redness 50% faster post-procedure",
      "Includes medical numbing cream and take-home recovery balm",
    ],
    popular: true,
    specialistIds: ["dr-elena-vance", "nadia-al-mansoor"],
  },
  {
    id: "bio-revitalization-peel",
    slug: "bio-revitalization-peel",
    name: "Bio-Revitalization Glass Peel",
    category: "facial",
    categoryLabel: "Medical Facials",
    tagline: "Needle-free dermal tightening and brightening without visible peeling.",
    description:
      "Powered by stabilized 33% TCA, kojic acid, and hydrogen peroxide, this next-generation Italian bio-stimulator penetrates deep to lift, brighten, and tighten without surface frosting or flaking.",
    durationMin: 40,
    price: 290,
    downtime: "Zero flaking downtime",
    recommendedSessions: "3–4 sessions, 10 days apart",
    idealFor: ["Sun damage", "Uneven tone", "Skin laxity", "Busy professionals"],
    benefits: [
      "Immediate lifted, porcelain-smooth skin finish",
      "Safe year-round across all Fitzpatrick skin tones I–VI",
      "Targets stubborn hyperpigmentation without social downtime",
    ],
    specialistIds: ["nadia-al-mansoor", "dr-elena-vance"],
  },
  {
    id: "oxygen-dome-led-facial",
    slug: "oxygen-dome-led-facial",
    name: "Oxygen Dome & LED Phototherapy",
    category: "facial",
    categoryLabel: "Medical Facials",
    tagline: "Hyperbaric oxygen mist and soothing barrier restoration.",
    description:
      "Designed for stressed, sensitized, or post-travel skin. Envelopes the face in 95% pure hyperbaric oxygen and ceramide anions alongside chilled cryo-sculpting and clinical Healite LED panels.",
    durationMin: 55,
    price: 195,
    downtime: "Zero downtime",
    recommendedSessions: "Monthly or post-flight",
    idealFor: ["Rosacea-prone skin", "Dry barrier", "Post-procedure calming", "Jet-lagged skin"],
    benefits: [
      "Neutralizes free radicals and calms visible redness instantly",
      "Deeply restores lipid barrier hydration",
      "Gentle enough for ultra-reactive skin types",
    ],
    specialistIds: ["sora-takahashi"],
  },
  {
    id: "picoglow-pigment-laser",
    slug: "picoglow-pigment-laser",
    name: "PicoGlow Pigment & Tone Laser",
    category: "laser",
    categoryLabel: "Laser & Aesthetic",
    tagline: "Picosecond acoustic toning for crystal-clear, even skin.",
    description:
      "Delivers trillionth-of-a-second photoacoustic pulses that shatter stubborn melanin clusters and melasma pigment without thermal heat damage—leaving skin luminous and even.",
    durationMin: 45,
    price: 380,
    downtime: "4–12h mild flush",
    recommendedSessions: "3–5 sessions",
    idealFor: ["Melasma", "Sun spots", "Post-acne dark marks", "Uneven complexion"],
    benefits: [
      "Low-heat acoustic energy safe for melanin-rich skin tones",
      "Simultaneously stimulates subtle dermal collagen",
      "Performed exclusively by our MD & NP laser clinicians",
    ],
    specialistIds: ["dr-elena-vance", "nadia-al-mansoor"],
  },
  {
    id: "clearsilk-pore-laser",
    slug: "clearsilk-pore-laser",
    name: "ClearSilk Vascular & Pore Refinement",
    category: "laser",
    categoryLabel: "Laser & Aesthetic",
    tagline: "No-downtime laser facial to calm redness and airbrush pores.",
    description:
      "Gentle non-ablative 1064nm micro-pulses warm the upper dermis to constrict dilated capillaries, soften flushing, and deliver an effortlessly airbrushed texture before big events.",
    durationMin: 40,
    price: 320,
    downtime: "Zero downtime",
    recommendedSessions: "3–6 sessions",
    idealFor: ["Facial redness & rosacea", "Broken capillaries", "Visible pores", "Fine texture"],
    benefits: [
      "Feels like warm sunlight—no numbing required",
      "Makeup can be worn immediately afterward",
      "Progressively diminishes diffuse redness and flushing",
    ],
    specialistIds: ["dr-elena-vance", "nadia-al-mansoor"],
  },
  {
    id: "total-crown-glow-ritual",
    slug: "total-crown-glow-ritual",
    name: "Total Crown & Glow Ritual",
    category: "package",
    categoryLabel: "Signature Packages",
    tagline: "Full scalp detox + Signature HydraFacial MD + dual LED therapy.",
    description:
      "Our most loved 105-minute sanctuary package uniting scalp wellness and facial radiance in a single seamless appointment. Leaves hair weightless and glossy and skin glass-clear.",
    durationMin: 105,
    price: 390,
    originalPrice: 455,
    downtime: "Zero downtime",
    recommendedSessions: "Quarterly or pre-occasion",
    idealFor: ["Complete self-care reset", "Pre-vacation prep", "Hair + skin renewal", "Gift experiences"],
    benefits: [
      "Saves $65 compared to booking individually",
      "Includes 200x scalp analysis and custom take-home mini serum",
      "Performed in our private sunlit Sanctuary Suite",
    ],
    popular: true,
    specialistIds: ["sora-takahashi", "nadia-al-mansoor"],
  },
  {
    id: "bridal-radiance-plan",
    slug: "bridal-radiance-plan",
    name: "Bridal & Red-Carpet Radiance Plan",
    category: "package",
    categoryLabel: "Signature Packages",
    tagline: "Two-visit transformation for camera-ready skin and luminous hair.",
    description:
      "Curated for brides, grooms, and milestone events: Visit 1 pairs Bio-Revitalization Glass Peel with HydraScalp Detox; Visit 2 finishes with Oxygen Dome Facial and Gloss Peptide Hair Infusion.",
    durationMin: 90,
    price: 680,
    originalPrice: 790,
    downtime: "Zero downtime",
    recommendedSessions: "2 scheduled visits",
    idealFor: ["Weddings & engagements", "Gala appearances", "Milestone photoshoots", "Grooming prep"],
    benefits: [
      "Saves $110 plus complimentary skin & hair timeline consultation",
      "Zero peeling or redness risk close to event date",
      "Dedicated clinician concierge check-in between visits",
    ],
    specialistIds: ["dr-elena-vance", "sora-takahashi", "nadia-al-mansoor"],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    patientName: "Camille Laurent",
    patientLocation: "Tribeca, NY",
    treatment: "Exosome Scalp Regeneration",
    category: "hair",
    rating: 5,
    quote:
      "After postpartum shedding left my temples visibly sparse, I felt overwhelmed by gimmicks. Dr. Thorne showed me actual 200x trichoscopy scans and designed a two-session Exosome plan. By week 10, baby hairs filled in everywhere.",
    outcome: "+34% measured follicle density at 12 weeks",
    visitDate: "November 2026",
    verified: true,
  },
  {
    id: "t2",
    patientName: "Maya Krishnan",
    patientLocation: "SoHo, NY",
    treatment: "Glass Skin Microneedling + Exosomes",
    category: "facial",
    rating: 5,
    quote:
      "I have medium-deep skin and was always nervous about scarring treatments. Dr. Vance tailored the needle depth carefully and the exosome serum calmed my skin in less than 24 hours. My cheek texture looks airbrushed.",
    outcome: "Smooth pore texture & zero post-inflammatory marks",
    visitDate: "November 2026",
    verified: true,
  },
  {
    id: "t3",
    patientName: "Daniel Mercer",
    patientLocation: "West Village, NY",
    treatment: "PRP Hair Follicle Revival",
    category: "hair",
    rating: 5,
    quote:
      "The clinic feels like a quiet architectural sanctuary rather than a sterile waiting room. Three PRP sessions with Dr. Thorne completely stopped my crown thinning—my barber noticed the thickness before I even told him.",
    outcome: "Crown shedding halted after session 2",
    visitDate: "October 2026",
    verified: true,
  },
  {
    id: "t4",
    patientName: "Sophia Alverez",
    patientLocation: "Brooklyn Heights, NY",
    treatment: "Total Crown & Glow Ritual",
    category: "package",
    rating: 5,
    quote:
      "Booking the combined scalp detox and HydraFacial right before my engagement shoot was the best decision. Sora's lymphatic massage sculpted my jawline and my hair stayed voluminous for days.",
    outcome: "Zero redness, immediate camera-ready glow",
    visitDate: "December 2026",
    verified: true,
  },
  {
    id: "t5",
    patientName: "Hannah Lindqvist",
    patientLocation: "Upper East Side, NY",
    treatment: "PicoGlow Pigment & Tone Laser",
    category: "laser",
    rating: 5,
    quote:
      "Years of summer melasma barely budged with prescription creams. Three gentle PicoGlow sessions with Nadia lifted the stubborn patches on my cheekbones without any peeling or downtime.",
    outcome: "80% reduction in sun spots & melasma",
    visitDate: "October 2026",
    verified: true,
  },
  {
    id: "t6",
    patientName: "Arjun Patel",
    patientLocation: "Midtown, NY",
    treatment: "HydraScalp Detox & Trichology",
    category: "hair",
    rating: 5,
    quote:
      "Seeing my scalp under the digital microscope was eye-opening. One HydraScalp session cleared years of styling-wax buildup and completely eliminated the tightness and flaking I thought was permanent.",
    outcome: "Balanced scalp & zero flaking from day one",
    visitDate: "November 2026",
    verified: true,
  },
];

export const CLINIC_FAQS: FAQItem[] = [
  {
    id: "faq-1",
    category: "booking",
    question: "Do I need a consultation before booking a hair or facial treatment?",
    answer:
      "Every first-time visit at Lumea begins with a complimentary 15-minute diagnostic assessment—including VISIA skin analysis or 200x digital trichoscopy—so your clinician confirms the protocol is ideal for your exact biology before starting.",
  },
  {
    id: "faq-2",
    category: "hair",
    question: "How soon will I see hair growth results from PRP or Exosome therapy?",
    answer:
      "Most patients notice reduced daily shedding within 3 to 5 weeks, followed by visible baby-hair density and thicker hair shafts between months 2 and 4. We document progress with standardized trichoscopy photos at every visit.",
  },
  {
    id: "faq-3",
    category: "facial",
    question: "Are Lumea's facials and lasers safe for deeper or sensitive skin tones?",
    answer:
      "Yes. Our medical team selects non-thermal picosecond wavelengths, 1064nm Nd:YAG ClearSilk pulses, and barrier-safe peels specifically calibrated for Fitzpatrick skin types I through VI without hyperpigmentation risk.",
  },
  {
    id: "faq-4",
    category: "booking",
    question: "What is your rescheduling and cancellation policy?",
    answer:
      "You can reschedule or cancel up to 24 hours prior to your appointment at no charge. Bookings submitted online are reviewed immediately by our care coordinator and confirmed via email or SMS.",
  },
  {
    id: "faq-5",
    category: "safety",
    question: "What hygiene and medical standards does Lumea follow?",
    answer:
      "All injectable, microneedling, and laser rooms follow hospital-grade sterilization, single-use sterile disposables, medical-grade HEPA air filtration, and physician oversight by our board-certified dermatology director.",
  },
  {
    id: "faq-6",
    category: "facial",
    question: "Can I combine a scalp treatment and a facial in the same visit?",
    answer:
      "Absolutely—our Total Crown & Glow Ritual combines HydraScalp Detox with our Signature HydraFacial MD in a single 105-minute sanctuary appointment, saving you both time and $65.",
  },
];

export const AVAILABLE_TIME_SLOTS = [
  "09:30 AM",
  "10:30 AM",
  "11:30 AM",
  "01:00 PM",
  "02:15 PM",
  "03:30 PM",
  "04:45 PM",
  "06:00 PM",
];

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getServiceById(id: string): ClinicService | undefined {
  return CLINIC_SERVICES.find((s) => s.id === id);
}

export function getSpecialistById(id: string): Specialist | undefined {
  return SPECIALISTS.find((sp) => sp.id === id);
}

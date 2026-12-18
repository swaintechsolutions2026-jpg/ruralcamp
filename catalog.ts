// Product catalog for phase 1. Prices are integer paise. Shared by browser and server;
// the server recomputes every booking total from this file, never from the browser.
import { IMG } from "./site";
import ramachandiImg from "@/assets/ramachandi.jpg";

export type ProductType = "group-tour" | "private-tour" | "package" | "stay";

export type PriceOption = {
  id: string;
  label: string;
  pricePaise: number | null; // null = price on request
  unit: "person" | "camp";
  personsPerUnit?: number;
  minTravellers?: number; // tier only applies from this group size
  maxTravellers?: number;
  minBillableUnits?: number; // billed for at least this many persons (e.g. a cottage room = 7)
};

export type ItineraryDay = { day: string; title: string; items: string[] };

export type RuleSection = { title: string; items: string[] };

export type Product = {
  type: ProductType;
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  image: string;
  location: string;
  startDate?: string; // YYYY-MM-DD, Asia/Kolkata
  endDate?: string;
  dateLabel?: string;
  duration?: string;
  category?: "Standard" | "Deluxe";
  status?: "open" | "completed";
  options: PriceOption[];
  itinerary?: ItineraryDay[];
  inclusions?: string[];
  exclusions?: string[];
  facilities?: string[];
  notes?: string[];
  rules?: RuleSection[]; // stay rules, timings, payment terms
  gallery?: string[]; // extra photos shown on the detail page
};

const rs = (n: number) => n * 100;

const GROUP_INCLUSIONS = [
  "Train tickets (Ex-Bhubaneswar options)",
  "Hotel accommodation",
  "Breakfast and dinner",
  "Sightseeing transport",
  "Dedicated guide",
  "Photography and videography",
];

export const GROUP_TOURS: Product[] = [
  {
    type: "group-tour",
    slug: "koraput-deluxe-16-oct-2026",
    title: "Koraput Deluxe Group Tour",
    kicker: "Deluxe departure",
    summary: "A deluxe group departure into the hills of Koraput, with pickup from Bhubaneswar or Koraput.",
    image: IMG.deomali,
    location: "Koraput, Odisha",
    startDate: "2026-10-16",
    endDate: "2026-10-16",
    dateLabel: "Departs 16 October 2026",
    category: "Deluxe",
    status: "open",
    options: [
      { id: "ex-bbsr", label: "Ex-Bhubaneswar", pricePaise: rs(6500), unit: "person" },
      { id: "ex-koraput", label: "Ex-Koraput", pricePaise: rs(4500), unit: "person" },
    ],
    inclusions: GROUP_INCLUSIONS,
    notes: ["Exact duration and day-wise plan for this departure will be confirmed by our team."],
  },
  {
    type: "group-tour",
    slug: "koraput-standard-30-oct-2026",
    title: "Koraput Standard Group Tour",
    kicker: "Standard departure",
    summary: "Four days by overnight train into Koraput — viewpoints, waterfalls, cave temples and coffee country.",
    image: IMG.koraputRoad,
    location: "Koraput, Odisha",
    startDate: "2026-10-30",
    endDate: "2026-11-02",
    dateLabel: "30 Oct – 2 Nov 2026",
    duration: "4 days incl. overnight train",
    category: "Standard",
    status: "open",
    options: [
      { id: "ex-bbsr-ac", label: "Ex-Bhubaneswar · AC train", pricePaise: rs(5500), unit: "person" },
      { id: "ex-bbsr-nonac", label: "Ex-Bhubaneswar · Non-AC train", pricePaise: rs(4500), unit: "person" },
      { id: "ex-koraput", label: "Ex-Koraput", pricePaise: rs(3500), unit: "person" },
    ],
    itinerary: [
      { day: "30 Oct", title: "Departure", items: ["Train from Bhubaneswar", "Overnight journey"] },
      { day: "31 Oct", title: "Koraput hills", items: ["Arrival & hotel check-in", "Deomali", "Talamali", "Coffee Garden", "Sai Temple", "Kanta Baunsuni Temple", "Hanuman attraction"] },
      { day: "1 Nov", title: "Waterfalls & temples", items: ["Duduma Waterfall", "Gupteswar Cave Temple", "Sabara Srikhetra", "Return journey"] },
      { day: "2 Nov", title: "Home", items: ["Arrival in Bhubaneswar"] },
    ],
    inclusions: GROUP_INCLUSIONS,
  },
  {
    type: "group-tour",
    slug: "koraput-deluxe-13-nov-2026",
    title: "Koraput Deluxe Group Tour",
    kicker: "2-Star Deluxe package",
    summary: "Deluxe stay in Semiliguda with two full days across Koraput's finest hills, falls and temples.",
    image: IMG.duduma,
    location: "Koraput, Odisha",
    startDate: "2026-11-13",
    endDate: "2026-11-16",
    dateLabel: "13 – 16 Nov 2026",
    duration: "4 days incl. overnight trains",
    category: "Deluxe",
    status: "open",
    options: [
      { id: "ex-bbsr", label: "Ex-Bhubaneswar", pricePaise: rs(6500), unit: "person" },
      { id: "ex-koraput", label: "Ex-Koraput", pricePaise: rs(4500), unit: "person" },
    ],
    itinerary: [
      { day: "13 Nov", title: "Departure", items: ["Bhubaneswar to Koraput by train", "Overnight journey"] },
      { day: "14 Nov", title: "Koraput hills", items: ["Arrival, hotel transfer & breakfast", "Deomali", "Talamali", "Coffee Garden", "Sai Temple", "Kanta Baunsuni Temple", "Hanuman attraction", "Dinner & night stay in Semiliguda"] },
      { day: "15 Nov", title: "Waterfalls & temples", items: ["Breakfast & checkout", "Duduma Waterfall", "Gupteswar Cave Temple", "Kolab Dam", "Sabara Srikhetra", "Evening train"] },
      { day: "16 Nov", title: "Home", items: ["Arrival at Bhubaneswar"] },
    ],
    inclusions: GROUP_INCLUSIONS,
  },
  {
    type: "group-tour",
    slug: "strangers-tour-9-oct-2026",
    title: "Strangers Tour",
    kicker: "Completed",
    summary: "Our 9–12 October 2026 Strangers Tour has been completed.",
    image: IMG.talamali,
    location: "Koraput, Odisha",
    startDate: "2026-10-09",
    endDate: "2026-10-12",
    dateLabel: "9 – 12 Oct 2026",
    status: "completed",
    options: [],
  },
];

export const PRIVATE_TOURS: Product[] = [
  {
    type: "private-tour",
    slug: "koraput-2-day-private",
    title: "2-Day Private Koraput Tour",
    kicker: "Your people. Your pace.",
    summary: "A private two-day circuit of Koraput with hotel stay, sightseeing vehicle, and pickup and drop.",
    image: IMG.koraputRoad,
    location: "Koraput, Odisha",
    duration: "2 days / 1 night",
    options: [
      { id: "std-8", label: "Standard · group of 8+", pricePaise: rs(3000), unit: "person", minTravellers: 8 },
      { id: "std-4", label: "Standard · group of 4–7", pricePaise: rs(3500), unit: "person", minTravellers: 4, maxTravellers: 7 },
      { id: "dlx-8", label: "Deluxe · group of 8+", pricePaise: rs(3500), unit: "person", minTravellers: 8 },
      { id: "dlx-4", label: "Deluxe · group of 4–7", pricePaise: rs(4000), unit: "person", minTravellers: 4, maxTravellers: 7 },
      { id: "couple", label: "Couple / 2–3 people", pricePaise: null, unit: "person", minTravellers: 2, maxTravellers: 3 },
    ],
    itinerary: [
      { day: "Day 1", title: "Hills & viewpoints", items: ["Pickup from Koraput Railway Station or Bus Stop", "Hotel check-in", "Damanjodi Township", "Kanta Baunsuni Temple", "Sai Temple", "108 Ft Hanuman", "Talamali Valley", "Deomali Hill Top", "Hotel night stay"] },
      { day: "Day 2", title: "Falls, caves & dams", items: ["Hotel checkout", "Sabara Srikhetra", "Duduma Waterfall", "Gupteswar Cave Temple", "Machhakund Hydro Project", "Kolab Dam", "Railway Station / Bus Stop drop"] },
    ],
    inclusions: ["Standard / Deluxe hotel stay", "Shared accommodation as per package", "Sightseeing vehicle", "Pickup and drop as per package"],
    exclusions: ["Meals, unless added to a custom package", "Sightseeing entry tickets, unless included"],
    notes: ["Sequence and timing may change for weather, road or safety reasons."],
  },
  {
    type: "package",
    slug: "three-state-adventure",
    title: "Odisha · Andhra · Chhattisgarh Adventure",
    kicker: "Three states. Four days.",
    summary: "Koraput's hills, Araku's coffee valleys and Borra Caves, and the great falls of Chhattisgarh.",
    image: IMG.deomali,
    location: "Odisha, Andhra Pradesh, Chhattisgarh",
    duration: "3 nights / 4 days",
    options: [
      { id: "group-4", label: "Based on 4 travellers", pricePaise: rs(7500), unit: "person", minTravellers: 4 },
      { id: "smaller", label: "Fewer than 4 travellers", pricePaise: null, unit: "person", maxTravellers: 3 },
    ],
    itinerary: [
      { day: "Day 1", title: "Koraput", items: ["Deomali", "Talamali", "Coffee Garden", "Kanta Baunsuni", "Sai Temple", "Hanuman attraction"] },
      { day: "Day 2", title: "Andhra Pradesh", items: ["Araku Valley", "Coffee Plantations", "Borra Caves", "Sabara Srikhetra"] },
      { day: "Day 3", title: "Chhattisgarh", items: ["Chitrakoot Waterfalls", "Tirathgarh Waterfalls"] },
      { day: "Day 4", title: "Koraput", items: ["Gupteswar", "Duduma Waterfall", "Kolab Dam"] },
    ],
    inclusions: ["Vehicle", "Driver-cum-guide", "Accommodation", "Railway Station / Bus Stop pickup and drop", "Food", "Entry tickets"],
  },
];

// ---------------------------------------------------------------------------
// Camping & cottage stays
// ---------------------------------------------------------------------------

/** Camping rates shared by the Thuria and Rani Duduma camp grounds. */
const CAMP_OPTIONS: PriceOption[] = [
  { id: "per-person", label: "Camping · per person", pricePaise: rs(500), unit: "person" },
  { id: "camp-2", label: "2-person camp (subject to availability)", pricePaise: rs(1000), unit: "camp", personsPerUnit: 2 },
  { id: "camp-3", label: "3-person camp (subject to availability)", pricePaise: rs(1500), unit: "camp", personsPerUnit: 3 },
];

/** Mud-house cottage: ₹500 per person, billed for at least 7 persons per room (₹3,500). */
const COTTAGE_OPTION: PriceOption = {
  id: "cottage",
  label: "Cottage · per person (min. 7 persons per room)",
  pricePaise: rs(500),
  unit: "person",
  minBillableUnits: 7,
};

const CAMP_FACILITIES = ["Camp (tent) stay", "Common washroom for all guests", "Common area for all guests"];

const PEAK_NOTE =
  "Peak dates: the ₹500 per person rate can be higher on the night of 24 December, 25 December, the night of 31 December and 1 January. Between 20 December and 5 January the rate may differ by occasion — we confirm the exact amount before you pay.";

/** House rules, timings and payment terms. Apply to camping and cottage stays alike. */
const stayRules = (foodLine: string): RuleSection[] => [
  {
    title: "Check-in & check-out",
    items: [
      "Check-in: from 10:30 AM.",
      "Check-out: 9:30 AM the next morning.",
      "This is not a 23 or 24-hour stay. Arrive any time after 10:30 AM and check out by 9:30 AM the next day.",
    ],
  },
  {
    title: "Payment",
    items: [
      "A 40% advance confirms your booking.",
      "The remaining balance must be paid before your camp or cottage is handed over.",
      "Extra items such as utensils, gas and firewood are given only after payment.",
    ],
  },
  {
    title: "Food & self-cooking",
    items: [
      foodLine,
      "Self-cooking extras: firewood ₹300 per bundle · gas ₹200 per kg · utensils about ₹500 (for groups of 3–6).",
      "Firewood, food, utensils and gas are arranged through third parties. The camp is not directly involved in these.",
    ],
  },
  {
    title: "Rules & penalties",
    items: [
      "Damage or mess (breakage, vomiting etc.): minimum penalty ₹500, higher depending on the damage.",
      "Enjoy yourselves, within limits. Abusive language is strictly not allowed.",
      "Guests who shout, quarrel or disturb other groups or the public beyond limits will be asked to leave on a single notice.",
    ],
  },
  {
    title: "Gate & service timing",
    items: [
      "Gate opens at 5:00 AM.",
      "Gate closes at 10:00 PM. Anyone who steps out must be back before 10:00 PM.",
      "No services are available after 10:00 PM.",
    ],
  },
];

const THURIA_FOOD_LINE =
  "Meals are available on order. A dhaba / hotel about 1 km from the Thuria / Surya Village sites lets guests order and bring food to the camp.";
const ASK_FOOD_LINE = "Meals are available on request. Please ask our team about food while booking.";

export const STAYS: Product[] = [
  {
    type: "stay",
    slug: "deomali-camping",
    title: "Deomali Camping",
    kicker: "Our signature camp",
    summary: "Sleep under the stars. Wake up above the clouds.",
    image: IMG.deomali,
    location: "Deomali, Koraput",
    options: [{ id: "per-person", label: "Per person", pricePaise: rs(400), unit: "person" }],
    facilities: ["Tent / base camp", "Mattress", "Pillow", "Blanket", "Chair", "Light", "Dedicated caretaker", "Next-day bathroom / freshen-up"],
    notes: ["Food, parking and pickup details are confirmed with you when we review your booking."],
  },
  {
    type: "stay",
    slug: "rural-stay-deomali",
    title: "Rural Stay Near Deomali",
    kicker: "Stay close to nature",
    summary: "Tiled-roof village cottages near Deomali — simple rooms, home food, open skies.",
    image: IMG.rural,
    location: "Near Deomali, Koraput",
    options: [{ id: "per-person", label: "Per person (from)", pricePaise: rs(400), unit: "person" }],
    facilities: ["Rural accommodation", "Room", "Bathroom", "Food available"],
  },
  {
    type: "stay",
    slug: "ramachandi-camping",
    title: "Ramachandi Camping",
    kicker: "By the Marine Drive",
    summary: "Beach-side camping near the Puri–Konark Marine Drive for couples, friends and small parties.",
    image: ramachandiImg,
    location: "Ramachandi, Puri–Konark Marine Drive",
    options: [{ id: "per-camp", label: "Per camp (2 persons)", pricePaise: rs(600), unit: "camp", personsPerUnit: 2 }],
    facilities: ["Camp / tent", "Foam mattress", "Bedsheet", "Pillow", "Blanket", "Disco lighting in party area", "Music facilities", "Firewood & cooking utensils at no extra charge"],
    notes: ["Advance reservation required.", "Ideal for couples, friends, small parties and special occasions."],
  },
  {
    type: "stay",
    slug: "thuria-rural-cottage-stay",
    title: "Rural Cottage Stay · Thuria",
    kicker: "Camp Ground 1",
    summary: "Mud-house cottages with tiled roofs and Warli wall art, plus tent camping, in a quiet hill-ringed valley at Thuria.",
    image: "/images/thuria-cottage-twilight-01.jpg",
    location: "Thuria, Odisha",
    options: [COTTAGE_OPTION, ...CAMP_OPTIONS],
    facilities: [
      "Mud house with tiled roof (Thuria)",
      "Personal bathroom",
      "Personal balcony",
      "Hot water",
      "Tent camping also available",
      "Common washroom and common area for campers",
    ],
    notes: [
      "Cottage rooms are booked for a minimum of 7 persons — that is ₹3,500 per room (₹500 per person).",
      PEAK_NOTE,
    ],
    rules: stayRules(THURIA_FOOD_LINE),
    gallery: [
      "/images/thuria-cottage-twilight-01.jpg",
      "/images/thuria-cottage-valley-05.jpg",
      "/images/thuria-cottage-warli-art-06.jpg",
      "/images/thuria-cottage-night-02.jpg",
      "/images/thuria-cottage-night-03.jpg",
      "/images/thuria-cottage-night-04.jpg",
    ],
  },
  {
    type: "stay",
    slug: "thuria-camp-ground-2",
    title: "Camping Ground · Thuria",
    kicker: "Camp Ground 2",
    summary: "A dedicated camping ground at Thuria — dome tents under covered shelters, string lights and open skies.",
    image: "/images/camp-ground-tents-shelter-01.jpg",
    location: "Thuria, Odisha",
    options: CAMP_OPTIONS,
    facilities: CAMP_FACILITIES,
    notes: [PEAK_NOTE],
    rules: stayRules(THURIA_FOOD_LINE),
    gallery: ["/images/camp-ground-tents-shelter-01.jpg"],
  },
  {
    type: "stay",
    slug: "rani-duduma-camping",
    title: "Rani Duduma Camping",
    kicker: "Camping ground",
    summary: "Tents lit by fairy lights, a bonfire and a covered dining hall — camping at Rani Duduma.",
    image: "/images/rani-duduma-tents-bonfire-02.jpg",
    location: "Rani Duduma, Odisha",
    options: CAMP_OPTIONS,
    facilities: CAMP_FACILITIES,
    notes: [PEAK_NOTE],
    rules: stayRules(ASK_FOOD_LINE),
    gallery: [
      "/images/rani-duduma-tents-bonfire-02.jpg",
      "/images/rani-duduma-tents-bonfire-03.jpg",
      "/images/rani-duduma-dining-hall-01.jpg",
      "/images/rani-duduma-star-lights-04.jpg",
      "/images/rani-duduma-tree-lights-05.jpg",
    ],
  },
];

/**
 * Talamali Valley camping is paused: no work is going on at that site and it has no
 * food or utensils. Kept here (not in ALL_PRODUCTS) so it can be restored later.
 */
export const PAUSED_STAYS: Product[] = [
  {
    type: "stay",
    slug: "talamali-valley-camping",
    title: "Talamali Valley Camping",
    kicker: "Open valley camping",
    summary: "Pitch up among the rolling grasslands of Talamali Valley.",
    image: IMG.talamali,
    location: "Talamali Valley, Koraput",
    options: [{ id: "per-person", label: "Per person", pricePaise: rs(400), unit: "person" }],
    notes: ["Facilities are shared with you when we confirm your booking."],
  },
];

export const ALL_PRODUCTS = [...GROUP_TOURS, ...PRIVATE_TOURS, ...STAYS];

export const findProduct = (slug: string) => ALL_PRODUCTS.find((p) => p.slug === slug);

export function todayInKolkata(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(now);
}

/** A departure is upcoming only while open and its start date has not passed. */
export function isUpcoming(p: Product, today = todayInKolkata()): boolean {
  return p.status === "open" && !!p.startDate && p.startDate >= today;
}

export const upcomingTours = (today?: string) => GROUP_TOURS.filter((t) => isUpcoming(t, today));
export const pastTours = (today?: string) => GROUP_TOURS.filter((t) => !isUpcoming(t, today));

export const startingPrice = (p: Product) => {
  const prices = p.options.map((o) => o.pricePaise).filter((n): n is number => n != null);
  return prices.length ? Math.min(...prices) : null;
};

export const formatINR = (paise: number) =>
  "₹" + (paise / 100).toLocaleString("en-IN", { maximumFractionDigits: 0 });

export const DESTINATIONS = [
  { name: "Deomali Hill Top", note: "Odisha's highest peak, wrapped in cloud", image: IMG.deomali },
  { name: "Talamali Valley", note: "Open grasslands and big skies", image: IMG.talamali },
  { name: "Duduma Waterfall", note: "A sheer drop through granite walls", image: IMG.duduma },
  { name: "Gupteswar Cave Temple", note: "An ancient Shiva shrine in limestone", image: IMG.gupteswar },
  { name: "Kolab Dam", note: "A vast reservoir ringed by hills", image: IMG.kolab },
  { name: "Sabara Srikhetra", note: "Koraput's gleaming white Jagannath temple", image: IMG.sabara },
  { name: "Kanta Baunsuni Temple", note: "A colourful hillside shrine", image: IMG.kanta },
  { name: "Koraput Roads", note: "Valley drives past paddy and grazing herds", image: IMG.koraputRoad },
];

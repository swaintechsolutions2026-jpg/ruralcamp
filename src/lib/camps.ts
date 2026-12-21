// Confirmed information for the Thuria and Rani Duduma camping locations, plus the
// camping policies (pricing, food, facilities, booking, rules, weather, special dates).
// Every page reads from here so prices and policies can never drift apart.
// Only add facts the business has confirmed. Do not add facilities, prices or claims.

export const CAMP_PRICE = 500; // ₹ per person, GST included
export const COTTAGE_PRICE = 500; // ₹ per person (GST status not yet confirmed — do not state it)
export const COTTAGE_MIN_PERSONS = 7; // full payment for 7 persons per room is compulsory

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 0 });

/** Facilities confirmed at all three camping locations. */
export const COMMON_FACILITIES = [
  { key: "water", label: "Drinking / regular water" },
  { key: "power", label: "Electricity and lights" },
  { key: "washroom", label: "Common washroom" },
  { key: "bonfire", label: "Common bonfire area" },
  { key: "caretaker", label: "Dedicated caretaker" },
  { key: "parking", label: "Vehicle parking" },
] as const;

export type FacilityKey = (typeof COMMON_FACILITIES)[number]["key"];

/** Cottage-only inclusions at Thuria Camp Ground 1. Never show these as common facilities. */
export const COTTAGE_INCLUSIONS = [
  "Personal bathroom",
  "Personal balcony",
  "Hot water",
  "Bed",
  "Mattress",
  "Bedsheet",
  "Pillow",
  "Blanket",
];

export type CampLocation = {
  slug: string;
  number: string;
  name: string;
  shortName: string;
  experience: string;
  tone: "sunset" | "forest" | "olive";
  place: string;
  distanceNote?: string;
  intro: string;
  hero: string;
  heroAlt: string;
  heroMobile?: string;
  gallery: { src: string; alt: string }[];
  hasCottage: boolean;
  food: string[];
};

const THURIA_FOOD = [
  "A dhaba / hotel is about 1 km away. Place your food order and staff can arrange to bring it to the camp.",
  "Online food delivery is not available.",
  "Self-cooking is allowed. Cooking gas and utensils are charged separately.",
];

export const CAMP_LOCATIONS: CampLocation[] = [
  {
    slug: "thuria-camp-ground-1",
    number: "01",
    name: "Thuria Camp Ground 1",
    shortName: "Thuria · Ground 1",
    experience: "Cottage + Camping",
    tone: "sunset",
    place: "Thuria, Odisha",
    intro:
      "Traditional mati (mud) and tile cottages alongside tent camping, in a quiet valley ringed by hills. Choose a camp under the open sky or a cottage room with its own bathroom and balcony.",
    hero: "/images/thuria-cottage-valley-05.jpg",
    heroAlt: "Thuria cottages lit up at dusk below the hills",
    heroMobile: "/images/thuria-cottage-twilight-01.jpg",
    gallery: [
      { src: "/images/thuria-cottage-twilight-01.jpg", alt: "Mati and tile cottages at twilight, Thuria" },
      { src: "/images/thuria-cottage-warli-art-06.jpg", alt: "Cottage verandah with Warli wall art, Thuria" },
      { src: "/images/thuria-cottage-valley-05.jpg", alt: "Cottages and string lights in the Thuria valley at night" },
      { src: "/images/thuria-cottage-night-02.jpg", alt: "Thuria cottages glowing at night below the hills" },
      { src: "/images/thuria-cottage-night-03.jpg", alt: "Night view across the fields to the Thuria cottages" },
      { src: "/images/thuria-cottage-night-04.jpg", alt: "Thuria cottages under a night sky" },
    ],
    hasCottage: true,
    food: THURIA_FOOD,
  },
  {
    slug: "thuria-camp-ground-2",
    number: "02",
    name: "Thuria Camp Ground 2",
    shortName: "Thuria · Ground 2",
    experience: "Pure Camping",
    tone: "forest",
    place: "Thuria, Odisha",
    distanceNote: "About 100 metres from Thuria Camp Ground 1",
    intro:
      "A separate ground just for camping: tents under covered shelters, string lights overhead and open skies all around. Simple, social and close to the earth.",
    hero: "/images/camp-ground-tents-shelter-01.jpg",
    heroAlt: "Dome tents under covered shelters with string lights at Thuria Camp Ground 2",
    gallery: [
      { src: "/images/camp-ground-tents-shelter-01.jpg", alt: "Dome tents under covered shelters at night, Thuria Camp Ground 2" },
    ],
    hasCottage: false,
    food: THURIA_FOOD,
  },
  {
    slug: "rani-duduma",
    number: "03",
    name: "Rani Duduma",
    shortName: "Rani Duduma",
    experience: "Nature Camping",
    tone: "olive",
    place: "Rani Duduma, Odisha",
    distanceNote: "About 25 km from Thuria",
    intro:
      "Tents strung with fairy lights, a bonfire under the stars and an on-site kitchen. Nature camping with everything you need close at hand.",
    hero: "/images/rani-duduma-tents-bonfire-02.jpg",
    heroAlt: "Tents with colourful lights and a bonfire at Rani Duduma",
    heroMobile: "/images/rani-duduma-tree-lights-05.jpg",
    gallery: [
      { src: "/images/rani-duduma-tents-bonfire-02.jpg", alt: "Tents and a bonfire at Rani Duduma" },
      { src: "/images/rani-duduma-tree-lights-05.jpg", alt: "A tent beside light-wrapped trees at Rani Duduma" },
      { src: "/images/rani-duduma-star-lights-04.jpg", alt: "A star-shaped light installation at the Rani Duduma camp" },
      { src: "/images/rani-duduma-dining-hall-01.jpg", alt: "The covered dining area at Rani Duduma" },
      { src: "/images/rani-duduma-tents-bonfire-03.jpg", alt: "Evening bonfire in front of the tents, Rani Duduma" },
    ],
    hasCottage: false,
    food: [
      "An on-site kitchen / hotel is available. Guests pay the kitchen / hotel directly.",
      "Self-cooking is allowed. Cooking gas and utensils are charged separately.",
    ],
  },
];

export const findLocation = (slug: string) => CAMP_LOCATIONS.find((l) => l.slug === slug);

/** Separately chargeable extras. Never add these to a package price automatically. */
export const EXTRA_CHARGES = [
  { service: "Bonfire wood", price: "₹300", unit: "per bunch" },
  { service: "Cooking gas", price: "₹200", unit: "per kg" },
  { service: "Utensils", price: "About ₹500", unit: "2–3 items, for about 5–6 people" },
];
export const UTENSIL_VARIATION = "Utensil prices can vary by ₹100–₹200.";

export const BOOKING_POLICY = [
  "A 50% advance payment confirms your booking.",
  "The remaining 50% must be paid before your camp or cottage is allotted.",
  "Extra items and additional services are provided only after payment.",
];

export const BOOKING_STEPS = [
  { title: "Choose a location", text: "Pick Thuria Camp Ground 1, Thuria Camp Ground 2 or Rani Duduma." },
  { title: "Contact Rural Camps", text: "Call, WhatsApp or send an enquiry with your dates and group size." },
  { title: "Confirm the details", text: "We check availability and confirm your booking details with you." },
  { title: "Pay 50% advance", text: "Your booking is confirmed once the advance is paid." },
  { title: "Pay the balance", text: "Pay the remaining 50% before your camp or cottage is allotted." },
  { title: "Enjoy your camp", text: "Settle in, light the bonfire and enjoy the outdoors." },
];

export const GUEST_TIMINGS = [
  { policy: "Check-in", time: "10:30 AM" },
  { policy: "Check-out", time: "9:30 AM, next day" },
  { policy: "Gate opens", time: "5:00 AM" },
  { policy: "Gate locks", time: "10:00 PM" },
  { policy: "Entry after gate lock", time: "Not allowed from 10:00 PM" },
  { policy: "Services close", time: "10:30 PM" },
];

export const GUEST_RULES = [
  "Please respect other visitors and their space.",
  "Abusive language is not allowed.",
  "Excessive noise is not allowed.",
  "Fights and disruptive behaviour are not allowed.",
  "Staff may give a first and second warning. Continued misconduct may lead to removal from the property.",
  "Damage or vomiting: a penalty of ₹500 or the actual cost of the damage, whichever is higher.",
];

export const WEATHER_POLICY =
  "Weather-related cancellations or rescheduling will be handled on a case-by-case basis. Please contact Rural Camps for assistance.";

export const SPECIAL_DATES_NOTE = "Prices may vary on special occasions.";
export const SPECIAL_DATES = ["24–25 December", "31 December", "1 January", "The festive period from 20 December to 5 January"];

export type Faq = { q: string; a: string };
export type FaqGroup = { title: string; items: Faq[] };

// Existing FAQs are kept (answers updated with confirmed policies); new questions added.
export const FAQ_GROUPS: FaqGroup[] = [
  {
    title: "Booking & payment",
    items: [
      {
        q: "How can I book a camping experience?",
        a: "Choose a location, then call, WhatsApp or send us an enquiry with your dates and number of guests. We confirm availability and booking details, then you pay a 50% advance to confirm.",
      },
      {
        q: "How much advance payment is required?",
        a: "For camping and cottage stays, a 50% advance confirms your booking and the remaining 50% is paid before your camp or cottage is allotted. For group and private tours, a 30% advance of the confirmed total secures your place.",
      },
      {
        q: "What is the cottage minimum occupancy?",
        a: "Cottages at Thuria Camp Ground 1 are ₹500 per person with a minimum of 7 persons per room. Full payment for 7 persons (₹3,500) is compulsory, even if fewer guests stay.",
      },
      {
        q: "Can prices change on special occasions?",
        a: "Yes, prices may vary on special occasions such as 24–25 December, 31 December, 1 January and the festive period from 20 December to 5 January. We confirm the price with you before you pay.",
      },
      {
        q: "What happens in case of bad weather?",
        a: WEATHER_POLICY,
      },
      {
        q: "How does cancellation work?",
        a: "Cancellation terms are shared with you before you pay the advance. Weather-related cancellations or rescheduling are handled case by case — please contact us.",
      },
    ],
  },
  {
    title: "Stay & facilities",
    items: [
      {
        q: "What is included in camping?",
        a: "Camping is ₹500 per person, GST included. It covers your camp stay and use of the common facilities at the location: drinking / regular water, electricity and lights, a common washroom, a common bonfire area, a dedicated caretaker and vehicle parking. Food, bonfire wood, cooking gas and utensils are not included.",
      },
      {
        q: "What facilities are available at all three locations?",
        a: "Thuria Camp Ground 1, Thuria Camp Ground 2 and Rani Duduma all have drinking / regular water, electricity and lights, a common washroom, a common bonfire area, a dedicated caretaker and vehicle parking. A personal bathroom, balcony and hot water come only with the cottages at Thuria Camp Ground 1.",
      },
      {
        q: "Is a bonfire available?",
        a: "Yes. All three locations have a common bonfire area. Bonfire wood is charged separately at ₹300 per bunch.",
      },
      {
        q: "What is included?",
        a: "Inclusions differ by package — each tour and stay page lists exactly what's included and excluded.",
      },
      {
        q: "What should I carry for camping?",
        a: "Warm layers, a torch, comfortable shoes, personal medicines, and a rain jacket in the monsoon season.",
      },
    ],
  },
  {
    title: "Food & cooking",
    items: [
      {
        q: "Is food included?",
        a: "No. Food is not included in camping or cottage prices. At Thuria, a dhaba / hotel about 1 km away takes orders and staff can arrange to bring the food. At Rani Duduma there is an on-site kitchen / hotel, paid directly. Online food delivery is not available.",
      },
      {
        q: "Can we bring our own food?",
        a: "Yes. You can bring your own food, cooking ingredients and personal items to Thuria and Rani Duduma.",
      },
      {
        q: "Is self-cooking allowed?",
        a: "Yes, self-cooking is allowed at Thuria and Rani Duduma.",
      },
      {
        q: "Are cooking gas and utensils included?",
        a: "No, they are charged separately: cooking gas is ₹200 per kg and utensils are about ₹500 (2–3 items for about 5–6 people), which can vary by ₹100–₹200.",
      },
    ],
  },
  {
    title: "Timings & guidelines",
    items: [
      {
        q: "What are the check-in and check-out timings?",
        a: "Check-in is at 10:30 AM and check-out is at 9:30 AM the next day.",
      },
      {
        q: "Is entry allowed after 10 PM?",
        a: "No. The gate locks at 10:00 PM and there is no entry after that. Services close at 10:30 PM and the gate opens again at 5:00 AM.",
      },
    ],
  },
  {
    title: "Tours & groups",
    items: [
      {
        q: "Do you offer private tours?",
        a: "Yes. Our 2-Day Private Koraput Tour is priced by group size, and we plan fully custom trips on request.",
      },
      {
        q: "Can couples and families book?",
        a: "Absolutely. Couple and small-group private tours are priced on request; families are welcome on group tours and camps.",
      },
      {
        q: "Can dates change due to weather?",
        a: "Hill roads and waterfalls depend on weather. We may adjust timing or sequence for safety and will always tell you in advance.",
      },
    ],
  },
];

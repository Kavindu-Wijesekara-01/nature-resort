import { pic, type Photo } from "@/data/gallery";

export const site = {
  name: "The Nature Resort",
  url: "https://thenatureresort.lk",
  tagline: "Garden rooms in Dambulla, Sri Lanka",
  description:
    "Family-run garden retreat in Dambulla, Sri Lanka. Three rooms with breakfast included, 700 m from town and 2.4 km from the Dambulla Cave Temple.",
  address: "Aluthwaththa, Dambulla 21100, Sri Lanka",
  district: "Matale District",
  phone: "+94 66 228 4870",
  phoneHref: "tel:+94662284870",
  whatsapp: "https://wa.me/94662284870",
  email: "stay@thenatureresort.lk",
  emailHref: "mailto:stay@thenatureresort.lk",
  bookingUrl: "https://www.booking.com/hotel/lk/the-nature-resort.en-gb.html",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=The+Nature+Resort+Aluthwaththa+Dambulla+Sri+Lanka",
  mapEmbedUrl:
    "https://www.google.com/maps?q=The+Nature+Resort+Aluthwaththa+Dambulla+Sri+Lanka&z=14&output=embed",
  coordinates: { lat: 7.8676, lng: 80.6517 },
  checkIn: "12:00 – 23:00",
  checkOut: "Until 10:00",
  rating: 9.1,
  reviewCount: 77,
  priceFrom: 7819,
  taxRate: 0.18,
};

export const nav = [
  { href: "/rooms", label: "Rooms" },
  { href: "/experiences", label: "Experiences" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const scoreCategories = [
  { label: "Staff", score: 9.5 },
  { label: "Cleanliness", score: 9.4 },
  { label: "Comfort", score: 9.4 },
  { label: "Value for money", score: 9.4 },
  { label: "Location", score: 9.3 },
  { label: "Facilities", score: 8.9 },
];

export const highlights = [
  { value: "9.1", label: "Guest rating", detail: "77 reviews" },
  { value: "700 m", label: "To Dambulla town", detail: "Town centre" },
  { value: "2.4 km", label: "Cave temple", detail: "UNESCO World Heritage Site" },
  { value: "17 km", label: "To Sigiriya", detail: "Lion Rock" },
];

/* ------------------------------------------------------------------ rooms */

export type Room = {
  slug: string;
  name: string;
  summary: string;
  details: string[];
  price: number;
  rateNote: string;
  size: string;
  guests: number;
  beds: string;
  view: string;
  photos: Photo[];
  amenities: string[];
  goodToKnow: string[];
};

export const rooms: Room[] = [
  {
    slug: "deluxe-double-room",
    name: "Deluxe Double Room",
    summary: "Air-conditioned double room with a private terrace facing the garden.",
    details: [
      "A full bed, air conditioning and soundproofing, with a private bathroom, dining table and electric kettle.",
      "The private terrace opens onto the garden. Breakfast is included.",
    ],
    price: 7819,
    rateNote: "For 2 guests, breakfast included",
    size: "16 m²",
    guests: 2,
    beds: "1 full bed",
    view: "Garden view",
    photos: [pic(97), pic(37), pic(54), pic(83), pic(5), pic(42), pic(49), pic(10)],
    amenities: [
      "Garden view",
      "Air conditioning",
      "Private bathroom",
      "Soundproofing",
      "Private terrace",
      "Dining table",
      "Electric kettle",
      "Mosquito net",
      "Clothes rack",
      "Free breakfast",
      "Daily housekeeping",
      "Room service",
    ],
    goodToKnow: [
      "Check-in 12:00 – 23:00, check-out until 10:00",
      "No extra beds or cribs available",
      "Non-smoking room",
      "Free private parking on site",
    ],
  },
  {
    slug: "standard-double-room",
    name: "Standard Double Room",
    summary: "A twin bed and a full bed for up to three guests, with a ceiling fan.",
    details: [
      "A twin bed and a full bed, suited to three guests or two friends travelling together. Private bathroom, terrace and soundproofed walls.",
      "Breakfast is included and parking on site is free.",
    ],
    price: 8388,
    rateNote: "For 3 guests, breakfast included",
    size: "16 m²",
    guests: 3,
    beds: "1 twin bed and 1 full bed",
    view: "Garden view",
    photos: [pic(104), pic(28), pic(64), pic(57), pic(23), pic(15), pic(77)],
    amenities: [
      "Garden view",
      "Private bathroom",
      "Soundproofing",
      "Private terrace",
      "Dining table",
      "Ceiling fan",
      "Mosquito net",
      "Clothes rack",
      "Free breakfast",
      "Daily housekeeping",
      "Room service",
      "Family friendly",
    ],
    goodToKnow: [
      "Check-in 12:00 – 23:00, check-out until 10:00",
      "Sleeps up to 3 guests",
      "No extra beds or cribs available",
      "Non-smoking room",
    ],
  },
  {
    slug: "deluxe-triple-room",
    name: "Deluxe Triple Room",
    summary: "A twin bed and a full bed with air conditioning and a garden terrace.",
    details: [
      "A twin bed and a full bed with air conditioning, a private bathroom and a terrace facing the garden.",
      "Breakfast is included. Packed breakfasts can be arranged for early starts to Sigiriya or a Minneriya safari.",
    ],
    price: 11983,
    rateNote: "For 3 guests, breakfast included",
    size: "16 m²",
    guests: 3,
    beds: "1 twin bed and 1 full bed",
    view: "Garden view",
    photos: [pic(9), pic(2), pic(3), pic(86), pic(89), pic(101), pic(103)],
    amenities: [
      "Garden view",
      "Air conditioning",
      "Private bathroom",
      "Soundproofing",
      "Private terrace",
      "Dining table",
      "Electric kettle",
      "Mosquito net",
      "Clothes rack",
      "Free breakfast",
      "Daily housekeeping",
      "Room service",
    ],
    goodToKnow: [
      "Check-in 12:00 – 23:00, check-out until 10:00",
      "Sleeps up to 3 guests",
      "No extra beds or cribs available",
      "Non-smoking room",
    ],
  },
];

/* ------------------------------------------------------------ experiences */

export type Experience = {
  slug: string;
  title: string;
  distance: string;
  drive: string;
  description: string;
  note: string;
  image: string;
  alt: string;
  position?: string;
};

export const experiences: Experience[] = [
  {
    slug: "dambulla-cave-temple",
    title: "Dambulla Cave Temple",
    distance: "2.4 km",
    drive: "7 min drive",
    description: "Five painted cave temples with 150 Buddha statues and views over the plain.",
    note: "UNESCO World Heritage Site. Go early.",
    image: "/images/places/dambulla-temple.jpg",
    alt: "Golden Buddha statue above the entrance to Dambulla Cave Temple",
    position: "50% 20%",
  },
  {
    slug: "sigiriya",
    title: "Sigiriya Lion Rock",
    distance: "17 km",
    drive: "30 min drive",
    description: "Rock fortress rising above the jungle. Best at sunrise or late afternoon.",
    note: "Packed breakfast available for early starts.",
    image: "/images/places/pidurangala.jpg",
    alt: "Sigiriya rock rising above the jungle, seen from Pidurangala",
    position: "50% 40%",
  },
  {
    slug: "minneriya",
    title: "Minneriya National Park",
    distance: "18 km",
    drive: "35 min drive",
    description: "Between June and September, elephants gather by the reservoir.",
    note: "Afternoon safari recommended.",
    image: "/images/places/minneriya.jpg",
    alt: "A herd of elephants grazing at Minneriya National Park",
    position: "50% 60%",
  },
  {
    slug: "the-garden",
    title: "The resort garden",
    distance: "On site",
    drive: "No travel needed",
    description: "Courtyard garden with shaded seating and an open-air dining pavilion.",
    note: "Open to guests all day.",
    image: pic(46).src,
    alt: pic(46).alt,
  },
];

export const nearby = [
  {
    group: "Culture and history",
    items: [
      { name: "Dambulla Cave Temple", distance: "2.4 km" },
      { name: "Ibbankatuwa Megalithic Tombs", distance: "4.4 km" },
      { name: "Kaludiya Pokuna", distance: "16 km" },
      { name: "Sigiriya Museum", distance: "17 km" },
      { name: "Sigiriya Rock", distance: "18 km" },
    ],
  },
  {
    group: "Nature and wildlife",
    items: [
      { name: "Apullana Wewa (lake)", distance: "1.3 km" },
      { name: "Gamudawa Public Playground", distance: "2.3 km" },
      { name: "Popham's Arboretum", distance: "4.7 km" },
      { name: "Proposed Reserve forest", distance: "6 km" },
      { name: "Minneriya-Giritale", distance: "18 km" },
    ],
  },
  {
    group: "Restaurants",
    items: [
      { name: "Dambulla town centre", distance: "700 m" },
      { name: "Jayabima Restaurant", distance: "850 m" },
      { name: "Okra Restaurant", distance: "950 m" },
      { name: "City Restaurant", distance: "1.4 km" },
    ],
  },
  {
    group: "Getting here",
    items: [
      { name: "Free private parking", distance: "On site" },
      { name: "Airport shuttle", distance: "On request" },
      { name: "Sigiriya Airport", distance: "15 km" },
      { name: "Victoria Reservoir Seaplane Base", distance: "81 km" },
    ],
  },
];

export const practicalNotes = [
  {
    title: "Getting around",
    text: "Tuk-tuks are available in town. Car hire, bicycle hire and airport transfers can be arranged at the front desk.",
  },
  {
    title: "Temple dress",
    text: "Cover shoulders and knees at temples and remove shoes before entering.",
  },
  {
    title: "Timing",
    text: "Visit Sigiriya and the cave temple early. For Minneriya, the late-afternoon safari is usually best.",
  },
];

/* ---------------------------------------------------------------- reviews */

export type Review = {
  quote: string;
  name: string;
  origin: string;
  date: string;
  score: string;
};

export const reviews: Review[] = [
  {
    quote:
      "We came for two nights and stayed for four. Breakfast was enormous and home-cooked, and the family could not have been kinder.",
    name: "Hannah & Tom",
    origin: "United Kingdom",
    date: "February 2026",
    score: "10",
  },
  {
    quote:
      "The perfect base for Dambulla and Sigiriya. Quiet, spotless and a short walk into town. We loved having dinner in the garden after a long day.",
    name: "Lukas",
    origin: "Germany",
    date: "January 2026",
    score: "9.6",
  },
  {
    quote:
      "The room was simple but very comfortable, with a lovely terrace looking into the trees. The welcome drink and the breakfast were highlights of our trip.",
    name: "Aiko",
    origin: "Japan",
    date: "December 2025",
    score: "9.3",
  },
  {
    quote:
      "Exceptional value. The hosts arranged our airport shuttle, packed breakfast for an early safari, and gave us good advice for avoiding the crowds at Sigiriya.",
    name: "Priya",
    origin: "India",
    date: "November 2025",
    score: "10",
  },
];

/* -------------------------------------------------------------- amenities */

export const amenities = [
  { icon: "trees", title: "Garden and terrace", text: "Courtyard garden, outdoor dining and shaded seating." },
  { icon: "coffee", title: "Breakfast included", text: "Continental, English/Irish, vegetarian, gluten-free or Asian." },
  { icon: "parking", title: "Free private parking", text: "On site. No reservation needed." },
  { icon: "plane", title: "Airport shuttle", text: "Paid transfers from Sigiriya Airport on request." },
  { icon: "bike", title: "Bike and car hire", text: "Arranged at the front desk." },
  { icon: "concierge", title: "24-hour front desk", text: "Private check-in and check-out, express service, wake-up calls." },
  { icon: "paw", title: "Pets welcome", text: "Pets stay free of charge." },
  { icon: "service", title: "Room service", text: "Meals, packed lunches and grocery delivery on request." },
] as const;

export const faqs = [
  {
    q: "What time is check-in and check-out?",
    a: "Check-in is from 12:00 to 23:00 and check-out is until 10:00. Private check-in and check-out are available, and the front desk is staffed 24 hours.",
  },
  {
    q: "Is breakfast included?",
    a: "Yes, with every room. Choose continental, full English/Irish, vegetarian, gluten-free or Asian, and let us know in advance.",
  },
  {
    q: "Is there Wi-Fi?",
    a: "There is no internet access at the resort. Mobile data coverage is widely available in Dambulla.",
  },
  {
    q: "How far are the main sights?",
    a: "Dambulla town centre is 700 m away, the Dambulla Cave Temple 2.4 km, Sigiriya 17 km, Minneriya National Park 18 km and Sigiriya Airport 15 km.",
  },
  {
    q: "Do you offer airport transfers?",
    a: "Yes. A paid shuttle can be arranged from Sigiriya Airport. We can also arrange car and bicycle hire, and packed breakfasts for early starts.",
  },
  {
    q: "Are pets allowed?",
    a: "Yes. Pets stay free of charge. Please tell us when you book.",
  },
  {
    q: "What is the cancellation policy?",
    a: "It depends on the rate. Flexible rates can be cancelled free of charge before 6:00 PM on the day of arrival. Non-refundable rates are paid before arrival.",
  },
  {
    q: "Can I pay at the property?",
    a: "On selected flexible rates, yes. No credit card is needed to reserve those. Taxes and fees are added to the room rate.",
  },
];

export const bookingTerms = [
  { title: "Check-in and check-out", text: "Check-in 12:00 – 23:00. Check-out until 10:00." },
  { title: "Payment", text: "Pay at the property on selected rates. Taxes and fees of 18% are added." },
  { title: "Cancellation", text: "Flexible rates are free to cancel until 6:00 PM on the day of arrival." },
  { title: "House rules", text: "Children and pets welcome. Non-smoking. No parties or events." },
];

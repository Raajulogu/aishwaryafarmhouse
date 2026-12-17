export const BUSINESS = {
  name: "Aishwaryam Farmstay",
  shortName: "Aishwaryam",
  tagline: "Tired of city noise? Come feel nature again",
  location: "Coimbatore, Tamil Nadu",
  vibe: "Peaceful • Family-Friendly Stay • Nature",
  instagramHandle: "@aishwaryamfarmstay",
  instagramUrl: "https://www.instagram.com/aishwaryamfarmstay",
  primaryPhoneDisplay: "+91 96264 39777",
  primaryPhoneHref: "tel:+919626439777",
  primaryWhatsAppDigits: "919626439777",
  secondaryPhoneDisplay: "+91 8838249450",
  secondaryPhoneHref: "tel:+918838249450",
  groupPriceDisplay: "₹15,000",
  groupPriceCaption: "Starting from ₹15,000 / up to 15 guests",
  agencyCredit: "Demo by Lumos Digital Media",
} as const;

export function getGeneralWhatsAppUrl(customMessage?: string): string {
  const message =
    customMessage ??
    "Hi Aishwaryam Farmstay! I would like to check availability & pricing for a stay in Coimbatore. Check-in date: ____ Guests: ____";
  return `https://wa.me/${BUSINESS.primaryWhatsAppDigits}?text=${encodeURIComponent(
    message
  )}`;
}

export function getRoomWhatsAppUrl(roomName: string): string {
  const message = `Hi Aishwaryam Farmstay! I want to book ${roomName}. Check-in date: ____ Guests: ____ Please share availability & price.`;
  return `https://wa.me/${BUSINESS.primaryWhatsAppDigits}?text=${encodeURIComponent(
    message
  )}`;
}

export interface RoomOption {
  id: string;
  name: string;
  badge: string;
  sleeps: string;
  priceLabel: string;
  priceSubtext: string;
  description: string;
  features: string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export const ROOM_OPTIONS: RoomOption[] = [
  {
    id: "family-room",
    name: "Family Room",
    badge: "Garden Wing",
    sleeps: "Sleeps 4–6",
    priceLabel: "Starting ₹4,500",
    priceSubtext: "/ night (indicative)",
    description:
      "Spacious, sunlit family suite with warm teak furnishings and direct views of our lush garden.",
    features: [
      "Sleeps 4–6 guests comfortably",
      "Split AC & ceiling fans",
      "Clean attached bathroom",
      "Lush garden view windows",
    ],
    image: "/images/room-family.jpg",
    imageAlt: "Family Room interior with teak beds and garden view",
  },
  {
    id: "group-farmhouse",
    name: "Group Farmhouse",
    badge: "Most Popular",
    sleeps: "Sleeps up to 15",
    priceLabel: "Starting from ₹15,000",
    priceSubtext: "/ night • up to 15 guests",
    description:
      "Book the entire private estate for family reunions, birthdays, and peaceful weekend retreats.",
    features: [
      "Full farmhouse exclusive access",
      "Sleeps up to 15 guests",
      "Private swimming pool & big lawn",
      "Equipped kitchen & dining area",
    ],
    image: "/images/room-group.jpg",
    imageAlt: "Full Group Farmhouse overlooking private pool and green lawn",
    featured: true,
  },
  {
    id: "premium-cottage",
    name: "Premium Cottage / Suite",
    badge: "Private Sit-Out",
    sleeps: "Sleeps 2–4",
    priceLabel: "Starting ₹3,500",
    priceSubtext: "/ night (indicative)",
    description:
      "Quiet standalone earth-toned cottage nestled under coconut palms with a serene private porch.",
    features: [
      "Sleeps 2–4 guests",
      "Peaceful private sit-out porch",
      "Panoramic nature & palm view",
      "AC, attached bath & WiFi",
    ],
    image: "/images/room-cottage.jpg",
    imageAlt: "Standalone Premium Cottage Suite surrounded by trees",
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  placeholderTag: string;
  image: string;
  alt: string;
  spanClass: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "pool",
    title: "Private Swimming Pool",
    category: "Poolside",
    placeholderTag: "IG Photo Slot 01 — Pool",
    image: "/images/gallery-pool.jpg",
    alt: "Private swimming pool surrounded by palms and stone deck",
    spanClass: "md:col-span-2 md:row-span-2",
  },
  {
    id: "lawn",
    title: "Expansive Green Lawn",
    category: "Lawn",
    placeholderTag: "IG Photo Slot 02 — Lawn",
    image: "/images/gallery-lawn.jpg",
    alt: "Lush green farmhouse lawn with outdoor seating at golden hour",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "rooms",
    title: "Warm Family Interiors",
    category: "Rooms",
    placeholderTag: "IG Photo Slot 03 — Rooms",
    image: "/images/room-family.jpg",
    alt: "Clean air-conditioned farmhouse bedroom with garden view",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "outdoor-seating",
    title: "Veranda & Outdoor Seating",
    category: "Outdoor Seating",
    placeholderTag: "IG Photo Slot 04 — Seating",
    image: "/images/about-veranda.jpg",
    alt: "Shaded teak wood veranda seating overlooking garden",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "greenery",
    title: "Lush Tropical Greenery",
    category: "Greenery",
    placeholderTag: "IG Photo Slot 05 — Greenery",
    image: "/images/gallery-greenery.jpg",
    alt: "Shaded tropical garden path lined with coconut palms",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "night-view",
    title: "Evening Lights & Campfire",
    category: "Night View",
    placeholderTag: "IG Photo Slot 06 — Night View",
    image: "/images/gallery-night.jpg",
    alt: "Farmhouse illuminated at dusk with string lights and pool glow",
    spanClass: "md:col-span-2 md:row-span-1",
  },
];

export interface AmenityItem {
  id: string;
  title: string;
  subtitle: string;
}

export const AMENITIES: AmenityItem[] = [
  {
    id: "pool",
    title: "Private Swimming Pool",
    subtitle: "Clean, exclusive pool for your family & group",
  },
  {
    id: "lawn",
    title: "Big Lawn",
    subtitle: "Lush open greens for games & gatherings",
  },
  {
    id: "kitchen",
    title: "Kitchen",
    subtitle: "Equipped kitchen for home-style meals",
  },
  {
    id: "parking",
    title: "Parking",
    subtitle: "Spacious, secure on-site parking",
  },
  {
    id: "family",
    title: "Family Friendly",
    subtitle: "Safe, private & welcoming for all ages",
  },
  {
    id: "pet",
    title: "Pet Friendly",
    subtitle: "Furry companions welcome on prior request",
  },
  {
    id: "bbq",
    title: "BBQ / Campfire",
    subtitle: "Cozy evening bonfire & grill setups",
  },
  {
    id: "nature",
    title: "Peaceful Nature",
    subtitle: "Surrounded by trees, breeze & birdsong",
  },
  {
    id: "wifi",
    title: "WiFi",
    subtitle: "Reliable connectivity when you need it",
  },
  {
    id: "power",
    title: "Power Backup",
    subtitle: "Uninterrupted comfort day and night",
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  groupType: string;
  rating: number;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "review-1",
    quote:
      "Peaceful place, kids loved it! The private pool and wide green lawn kept everyone happy from morning to night without stepping out.",
    author: "Karthik & Family",
    groupType: "Weekend Family Stay • 12 Guests",
    rating: 5,
  },
  {
    id: "review-2",
    quote:
      "Best family getaway near Coimbatore. So quiet and green, with spotless rooms and a lovely evening campfire setup for our celebration.",
    author: "Priya Narayanan",
    groupType: "Birthday Get-together • 15 Guests",
    rating: 5,
  },
  {
    id: "review-3",
    quote:
      "Truly a farmhouse that feels like home. Waking up to fresh air and coconut trees instead of traffic noise was the reset we needed.",
    author: "Arjun & Friends",
    groupType: "Group Farmhouse Stay • Coimbatore",
    rating: 5,
  },
];

export const ABOUT_STATS = [
  { value: "15+", label: "Guests Capacity" },
  { value: "100%", label: "Family Friendly" },
  { value: "Peaceful", label: "Location" },
  { value: "Coimbatore", label: "Tamil Nadu" },
] as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Rooms", href: "#rooms" },
  { label: "Amenities", href: "#amenities" },
  { label: "Contact", href: "#contact" },
] as const;

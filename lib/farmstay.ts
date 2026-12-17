export const BUSINESS = {
  name: "Aishwaryam Farmstay",
  shortName: "Aishwaryam",
  tagline: "Tired of city noise? Come feel nature again",
  brochureSubtitle: "Resort Luxury in Nature",
  quote: "Nature is not a place to visit, it is home.",
  experienceNote: "Come for the nature, stay for the experience.",
  location: "Coimbatore, Tamil Nadu",
  fullAddress:
    "303/3, Kulatheri, Muttathuvayal, Semmedu, Coimbatore, Tamil Nadu - 641114",
  googleMapsUrl: "https://maps.app.goo.gl/o4sSiUNiLfTXKGFu7",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=Aishwaryam+Farm+Stay+303%2F3+Kulatheri+Muttathuvayal+Semmedu+Tamil+Nadu+641114&t=&z=14&ie=UTF8&iwloc=&output=embed",
  email: "aishwaryamfarmstay@gmail.com",
  websiteDisplay: "www.aishwaryamfarmstay.com",
  vibe: "Peaceful • Family-Friendly Stay • Nature",
  instagramHandle: "@aishwaryamfarmstay",
  instagramUrl: "https://www.instagram.com/aishwaryamfarmstay",
  primaryPhoneDisplay: "+91 96264 39777",
  primaryPhoneHref: "tel:+919626439777",
  primaryWhatsAppDigits: "919626439777",
  secondaryPhoneDisplay: "+91 8838249450",
  secondaryPhoneHref: "tel:+918838249450",
  groupPriceDisplay: "₹15,000",
  groupPriceCaption: "Starting from ₹15,000 / up to 15 guests (Sun – Thu)",
  checkInTime: "01:00 PM",
  checkOutTime: "11:00 AM",
  agencyCredit: "Crafted by Lumos Digital Media",
} as const;

export const TARIFF_TIERS = [
  {
    id: "weekday",
    days: "Sunday – Thursday",
    price: "₹15,000",
    note: "Starting tariff • Up to 15 guests",
    highlight: false,
  },
  {
    id: "friday",
    days: "Friday",
    price: "₹20,000",
    note: "Weekend Eve • Full private stay",
    highlight: false,
  },
  {
    id: "saturday",
    days: "Saturday",
    price: "₹25,000",
    note: "Peak Weekend • Full private stay",
    highlight: true,
  },
] as const;

export const MEAL_PACKAGES = [
  {
    id: "dinner-breakfast",
    label: "Dinner + Breakfast",
    price: "₹900",
    unit: "per guest",
  },
  {
    id: "all-meals",
    label: "Lunch + Breakfast + Dinner",
    price: "₹1,500",
    unit: "per guest",
  },
] as const;

export const IDEAL_FOR = [
  "Family Getaways",
  "Corporate Offsites",
  "Private Celebrations",
  "Weekend Retreats",
] as const;

export const HOUSE_GUIDELINES = [
  "Check-in from 01:00 PM & check-out until 11:00 AM",
  "Pets are not allowed on the property",
  "Self-cooking is not permitted inside; fresh farmstay meal packages are available",
  "No music after 10:00 PM & outside speakers are not allowed",
  "No smoking or alcohol inside rooms or around the swimming pool",
  "Terrace access open until 08:00 PM",
] as const;

export const ADDITIONAL_STAY_INFO = [
  "Check-in from 01:00 PM, Check-out until 11:00 AM.",
  "Drugs are strictly prohibited. Carrying or using any illegal substances on the premises is not allowed.",
  "Valid government ID (Aadhaar Card) and guest acknowledgement signature are required at check-in.",
] as const;

export const FULL_STAY_GUIDELINES = [
  "Check-in and check-out timings must be followed.",
  "No music after 10:00 PM & outside speakers are not allowed.",
  "No alcohol or smoking inside the rooms.",
  "Illegal activities and misconduct are strictly prohibited.",
  "Any damage to property will be charged accordingly.",
  "Pets are not allowed.",
  "Follow swimming pool rules and timings. Food & alcohol are strictly not allowed in or around the pool.",
  "Terrace usage is allowed until 08:00 PM.",
  "Cooking is not allowed inside the property.",
  "Please take care of personal belongings; management is not responsible for loss or damage.",
] as const;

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

export interface RoomPhoto {
  src: string;
  alt: string;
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
  photos: RoomPhoto[];
  featured?: boolean;
}

export const ROOM_OPTIONS: RoomOption[] = [
  {
    id: "family-room",
    name: "Family Room",
    badge: "AC Suite",
    sleeps: "Sleeps 4–6",
    priceLabel: "Tariff on WhatsApp",
    priceSubtext: "Included in full stay or room enquiry",
    description:
      "Spacious luxury AC suite with queen bedding, wooden lounge seating, smart TV, and spotless attached bath.",
    features: [
      "Sleeps 4–6 guests comfortably",
      "Split AC, ceiling fan & TV",
      "Modern attached bathroom",
      "Direct access to lawn & pool",
    ],
    image: "/images/bedroom-ac-suite.jpg",
    imageAlt:
      "Aishwaryam Farmstay Family Room with queen bed, AC, TV, and wooden lounge chairs",
    photos: [
      {
        src: "/images/bedroom-ac-suite.jpg",
        alt: "Family Room queen bed, AC, TV, and wooden lounge chairs",
      },
      {
        src: "/images/bedroom-ac-suite-warm.jpg",
        alt: "Warm evening lighting inside the AC Family Room",
      },
      {
        src: "/images/attached-bathroom.jpg",
        alt: "Modern attached bathroom with wash basin and patterned tiles",
      },
      {
        src: "/images/bathroom-vanity-wide.jpg",
        alt: "Spacious bathroom vanity, rain shower, and tiled floor",
      },
      {
        src: "/images/bathroom-rain-shower.jpg",
        alt: "Rain shower enclosure with patterned stone wall tiles",
      },
      {
        src: "/images/bathroom-suite-interior.jpg",
        alt: "Clean attached bathroom interior with vanity and fittings",
      },
      {
        src: "/images/bedroom-lounge-view.jpg",
        alt: "Suite seating area with lounge chairs and coffee table",
      },
      {
        src: "/images/pergola-veranda-seating.jpg",
        alt: "Shaded outdoor veranda seating just outside the rooms",
      },
      {
        src: "/images/palm-walkway-day.jpg",
        alt: "Palm-lined stone pathway connecting rooms to the lawn and pool",
      },
    ],
  },
  {
    id: "group-farmhouse",
    name: "Group Farmhouse",
    badge: "Most Popular",
    sleeps: "Sleeps up to 15",
    priceLabel: "₹15,000 – ₹25,000",
    priceSubtext: "Sun–Thu ₹15k • Fri ₹20k • Sat ₹25k",
    description:
      "Exclusive access to the entire villa, covered pavilion deck, private swimming pool, vast green lawns, and outdoor games.",
    features: [
      "Full farmhouse exclusive access (up to 15 guests)",
      "Private swimming pool & vast green lawns",
      "Outdoor dining pavilion & movie screen",
      "Badminton court, kids play & 24/7 security",
    ],
    image: "/images/pavilion-courtyard-wide.jpg",
    imageAlt:
      "Full Aishwaryam Farmstay covered pavilion deck, paved courtyard, and green lawn",
    featured: true,
    photos: [
      {
        src: "/images/pavilion-courtyard-wide.jpg",
        alt: "Covered wooden pavilion deck, paved courtyard, and green lawn",
      },
      {
        src: "/images/hero-farmhouse-aerial.jpg",
        alt: "Aerial view of the entire estate, pool, lawn, and farmland",
      },
      {
        src: "/images/pool-lawn-aerial.jpg",
        alt: "Aerial view of the private swimming pool and manicured lawn",
      },
      {
        src: "/images/pavilion-cinema-night.jpg",
        alt: "Evening pavilion lit up with outdoor movie screen on the lawn",
      },
      {
        src: "/images/lawn-garden-day.jpg",
        alt: "Sunlit green lawn with stepping path and cinema wall",
      },
      {
        src: "/images/lawn-cinema-day-wide.jpg",
        alt: "Wide view of the green lawn and garden walkway",
      },
      {
        src: "/images/vast-green-lawn.jpg",
        alt: "Expansive manicured lawn surrounded by trees",
      },
      {
        src: "/images/pergola-buffet-dining.jpg",
        alt: "Covered outdoor buffet and family dining setup",
      },
      {
        src: "/images/pergola-buffet-night.jpg",
        alt: "Pavilion buffet illuminated in warm gold and green at night",
      },
      {
        src: "/images/terrace-pantry-night.jpg",
        alt: "Open-air terrace dining and serving counter at night",
      },
      {
        src: "/images/badminton-courtyard.jpg",
        alt: "Outdoor badminton court on the paved courtyard",
      },
      {
        src: "/images/kids-play-lawn.jpg",
        alt: "Courtyard mini football and kids outdoor play space",
      },
      {
        src: "/images/farm-cows-nature.jpg",
        alt: "Authentic farm animals and natural surroundings",
      },
      {
        src: "/images/lawn-cinema-cricket-night.jpg",
        alt: "Outdoor cricket match screening on the green lawn at night",
      },
      {
        src: "/images/pavilion-event-night.jpg",
        alt: "Pavilion event lighting, audio setup, and outdoor cinema",
      },
      {
        src: "/images/pavilion-party-lights-night.jpg",
        alt: "Evening celebration lighting under the covered wooden deck",
      },
      {
        src: "/images/pool-villa-night-aerial.jpg",
        alt: "Aerial night view of the illuminated swimming pool and villa",
      },
      {
        src: "/images/aerial-night-pool-estate.jpg",
        alt: "Full estate lit up at night with blue pool and palm walkway",
      },
    ],
  },
  {
    id: "premium-cottage",
    name: "Premium Cottage / Suite",
    badge: "Lounge & Privacy",
    sleeps: "Sleeps 2–4",
    priceLabel: "Tariff on WhatsApp",
    priceSubtext: "Enquire for custom dates & rates",
    description:
      "Calm, spacious private suite featuring a cozy lounge corner, wardrobe, full-length drapes, and serene farm views.",
    features: [
      "Sleeps 2–4 guests",
      "Private lounge chairs & coffee table",
      "Peaceful garden & palm views",
      "AC, attached bath & Wi-Fi access",
    ],
    image: "/images/bedroom-lounge-view.jpg",
    imageAlt:
      "Aishwaryam Farmstay Premium Suite with lounge seating, wardrobe, and warm lighting",
    photos: [
      {
        src: "/images/bedroom-lounge-view.jpg",
        alt: "Premium Suite bedroom with lounge seating, wardrobe, and drapes",
      },
      {
        src: "/images/bedroom-lounge-suite.jpg",
        alt: "Wide angle of the suite with crisp white bedding and TV",
      },
      {
        src: "/images/bathroom-suite-interior.jpg",
        alt: "Private modern bathroom with patterned stone tiles",
      },
      {
        src: "/images/palm-walkway-day.jpg",
        alt: "Lush palm-lined stone pathway outside the suites",
      },
      {
        src: "/images/pergola-veranda-seating.jpg",
        alt: "Shaded outdoor seating deck surrounded by tropical greenery",
      },
      {
        src: "/images/palm-walkway-night.jpg",
        alt: "Warm strip lighting along the palm pathway at night",
      },
      {
        src: "/images/palm-walkway-pool-night.jpg",
        alt: "Night walk from the illuminated palm path toward the pool",
      },
      {
        src: "/images/villa-night-exterior.jpg",
        alt: "Modern villa facade glowing at night",
      },
      {
        src: "/images/villa-night-courtyard.jpg",
        alt: "Illuminated villa courtyard and upper terrace at night",
      },
    ],
  },
];

export type GalleryCategory =
  | "All"
  | "Pool & Lawn"
  | "Rooms & Dining"
  | "Outdoor & Farm"
  | "Night View"
  | "Food Menu";

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "All",
  "Pool & Lawn",
  "Rooms & Dining",
  "Outdoor & Farm",
  "Night View",
  "Food Menu",
];

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  image: string;
  alt: string;
  spanClass: string;
  portrait?: boolean;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "pool-lawn-aerial",
    title: "Private Swimming Pool & Lawn",
    category: "Pool & Lawn",
    image: "/images/pool-lawn-aerial.jpg",
    alt: "Aerial view of the private turquoise swimming pool, stone deck, and manicured green lawn surrounded by farmland",
    spanClass: "md:col-span-2 md:row-span-2",
  },
  {
    id: "hero-farmhouse-aerial",
    title: "Aerial Estate & Western Ghats View",
    category: "Pool & Lawn",
    image: "/images/hero-farmhouse-aerial.jpg",
    alt: "Panoramic aerial view of Aishwaryam Farmstay surrounded by green fields and hills",
    spanClass: "md:col-span-2 md:row-span-1",
  },
  {
    id: "lawn-garden-day",
    title: "Vast Green Lawns & Outdoor Screen",
    category: "Pool & Lawn",
    image: "/images/lawn-garden-day.jpg",
    alt: "Green farmhouse lawn with stone stepping pathway and outdoor projector screen wall",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "pergola-veranda-seating",
    title: "Outdoor Dining & Garden Pavilion",
    category: "Outdoor & Farm",
    image: "/images/pergola-veranda-seating.jpg",
    alt: "Covered wooden-deck pavilion opening out to tropical palms and garden seating",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "bedroom-ac-suite",
    title: "Spacious Luxury AC Suite",
    category: "Rooms & Dining",
    image: "/images/bedroom-ac-suite.jpg",
    alt: "Clean AC guest bedroom with crisp white linens, lounge chairs, and TV",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "palm-walkway-day",
    title: "Palm-Lined Garden Walkway",
    category: "Outdoor & Farm",
    image: "/images/palm-walkway-day.jpg",
    alt: "Shaded stone stepping walkway lined with lush green palms",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "pavilion-cinema-night",
    title: "Evening Pavilion & Outdoor Cinema",
    category: "Night View",
    image: "/images/pavilion-cinema-night.jpg",
    alt: "Warmly lit covered pavilion at night with outdoor movie and cricket screen on the lawn",
    spanClass: "md:col-span-2 md:row-span-1",
  },
  {
    id: "badminton-courtyard",
    title: "Outdoor Badminton Court",
    category: "Outdoor & Farm",
    image: "/images/badminton-courtyard.jpg",
    alt: "Badminton net and rackets ready on the farmhouse courtyard",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "lawn-cinema-day-wide",
    title: "Garden Lawn & Stone Path",
    category: "Pool & Lawn",
    image: "/images/lawn-cinema-day-wide.jpg",
    alt: "Lush green garden lawn with stone pathway and outdoor screen wall",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "vast-green-lawn",
    title: "Open Lawn for Celebrations",
    category: "Pool & Lawn",
    image: "/images/vast-green-lawn.jpg",
    alt: "Wide manicured green lawn bordered by tall trees",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "pavilion-courtyard-wide",
    title: "Pavilion Deck & Courtyard",
    category: "Pool & Lawn",
    image: "/images/pavilion-courtyard-wide.jpg",
    alt: "Wide view of the covered wooden deck pavilion and paved courtyard",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "bedroom-ac-suite-warm",
    title: "Warm Ambient Bedroom Suite",
    category: "Rooms & Dining",
    image: "/images/bedroom-ac-suite-warm.jpg",
    alt: "AC guest room with warm lighting and wooden seating",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "bedroom-lounge-view",
    title: "Premium Suite & Lounge Corner",
    category: "Rooms & Dining",
    image: "/images/bedroom-lounge-view.jpg",
    alt: "Guest suite with queen bed, wardrobe, drapes, and lounge chairs",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "bedroom-lounge-suite",
    title: "Suite Interior & Dressing Area",
    category: "Rooms & Dining",
    image: "/images/bedroom-lounge-suite.jpg",
    alt: "Spacious guest bedroom looking toward the lounge corner and wardrobe",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "attached-bathroom",
    title: "Modern Attached Bathroom",
    category: "Rooms & Dining",
    image: "/images/attached-bathroom.jpg",
    alt: "Clean modern bathroom with patterned stone tiles and rain shower",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "bathroom-vanity-wide",
    title: "Bathroom Vanity & Rain Shower",
    category: "Rooms & Dining",
    image: "/images/bathroom-vanity-wide.jpg",
    alt: "Wide view of the attached bathroom with ceramic basin and shower",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "bathroom-rain-shower",
    title: "Stone-Tiled Rain Shower",
    category: "Rooms & Dining",
    image: "/images/bathroom-rain-shower.jpg",
    alt: "Warm-lit rain shower area with patterned ceramic tiles",
    spanClass: "md:col-span-1 md:row-span-1",
    portrait: true,
  },
  {
    id: "bathroom-suite-interior",
    title: "Suite En-Suite Bath",
    category: "Rooms & Dining",
    image: "/images/bathroom-suite-interior.jpg",
    alt: "Spotless en-suite bathroom with modern fittings",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "pergola-buffet-dining",
    title: "Outdoor Dining & Events Deck",
    category: "Rooms & Dining",
    image: "/images/pergola-buffet-dining.jpg",
    alt: "Covered outdoor buffet and dining setup surrounded by lush green plants",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "pergola-buffet-night",
    title: "Evening Pavilion Buffet",
    category: "Rooms & Dining",
    image: "/images/pergola-buffet-night.jpg",
    alt: "Nighttime buffet setup under warm strip lights and emerald garden foliage",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "terrace-pantry-night",
    title: "Terrace Dining & Serving Counter",
    category: "Rooms & Dining",
    image: "/images/terrace-pantry-night.jpg",
    alt: "Illuminated open-air terrace dining and serving counter at night",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "kids-play-lawn",
    title: "Courtyard Outdoor Games",
    category: "Outdoor & Farm",
    image: "/images/kids-play-lawn.jpg",
    alt: "Mini football goal on the courtyard beside lush hedges and pavilion",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "farm-cows-nature",
    title: "Authentic Farm Life",
    category: "Outdoor & Farm",
    image: "/images/farm-cows-nature.jpg",
    alt: "Farm cattle beside golden hay stacks at Aishwaryam Farmstay",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "pool-villa-night-aerial",
    title: "Illuminated Pool & Villa Night View",
    category: "Night View",
    image: "/images/pool-villa-night-aerial.jpg",
    alt: "Aerial night view of Aishwaryam Farmstay showing the glowing pool and villa lights",
    spanClass: "md:col-span-2 md:row-span-1",
  },
  {
    id: "aerial-night-pool-estate",
    title: "Night Aerial Estate & Pool Lights",
    category: "Night View",
    image: "/images/aerial-night-pool-estate.jpg",
    alt: "Top-down night view of the illuminated pool, palm path, pavilion, and villa",
    spanClass: "md:col-span-2 md:row-span-1",
  },
  {
    id: "palm-walkway-night",
    title: "Lit Palm Pathway at Night",
    category: "Night View",
    image: "/images/palm-walkway-night.jpg",
    alt: "Architectural warm strip lighting along the palm-lined stone pathway at night",
    spanClass: "md:col-span-1 md:row-span-1",
    portrait: true,
  },
  {
    id: "palm-walkway-pool-night",
    title: "Night Walk to the Pool",
    category: "Night View",
    image: "/images/palm-walkway-pool-night.jpg",
    alt: "Lit palm corridor leading toward the glowing swimming pool at night",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "villa-night-exterior",
    title: "Modern Villa Exterior at Night",
    category: "Night View",
    image: "/images/villa-night-exterior.jpg",
    alt: "Warmly illuminated modern farmhouse exterior at night",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "villa-night-courtyard",
    title: "Villa Courtyard Under Night Lights",
    category: "Night View",
    image: "/images/villa-night-courtyard.jpg",
    alt: "Evening architectural strip lighting across the farmhouse facade and lawn",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "lawn-cinema-cricket-night",
    title: "Outdoor Cricket Screening on Lawn",
    category: "Night View",
    image: "/images/lawn-cinema-cricket-night.jpg",
    alt: "Live sports screening on the outdoor projector screen across the green lawn",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "pavilion-event-night",
    title: "Evening Event & Sound Setup",
    category: "Night View",
    image: "/images/pavilion-event-night.jpg",
    alt: "Covered pavilion prepared for evening gatherings, music, and outdoor projection",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "pavilion-party-lights-night",
    title: "Celebration Lights Under Pavilion",
    category: "Night View",
    image: "/images/pavilion-party-lights-night.jpg",
    alt: "Warm celebration lighting across the wooden pavilion floor at night",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "menu-meals-packages",
    title: "Farmstay Breakfast, Lunch & Dinner Menu",
    category: "Food Menu",
    image: "/images/menu-meals-packages.jpg",
    alt: "Aishwaryam Farm Stay meal packages menu for Breakfast, Lunch, and Dinner",
    spanClass: "md:col-span-2 md:row-span-2",
    portrait: true,
  },
  {
    id: "menu-snacks-specials",
    title: "Starters, Dosa & Specials Menu",
    category: "Food Menu",
    image: "/images/menu-snacks-specials.jpg",
    alt: "Aishwaryam Farm Stay starters, beverages, dosa varieties, momos, and specials menu",
    spanClass: "md:col-span-2 md:row-span-2",
    portrait: true,
  },
];

export interface AmenityItem {
  id: string;
  title: string;
  subtitle: string;
}

export const AMENITIES: AmenityItem[] = [
  {
    id: "rooms",
    title: "Spacious Luxury Rooms",
    subtitle: "Clean AC suites with modern attached baths & lounge seating",
  },
  {
    id: "pool",
    title: "Swimming Pool",
    subtitle: "Private pool with shallow steps for family & kids",
  },
  {
    id: "kitchen",
    title: "Outdoor Dining & Events",
    subtitle: "Shaded pavilion dining with fresh farmstay meal packages",
  },
  {
    id: "lawn",
    title: "Vast Green Lawns",
    subtitle: "Expansive lawns for events, celebrations & outdoor cinema",
  },
  {
    id: "games",
    title: "Outdoor Games",
    subtitle: "Badminton court, kids football & open courtyard play",
  },
  {
    id: "parking",
    title: "Ample Parking Space",
    subtitle: "Spacious, secure on-site paved courtyard parking",
  },
  {
    id: "wifi",
    title: "Wi-Fi Access",
    subtitle: "Reliable connectivity for workcations & offsites",
  },
  {
    id: "security",
    title: "24/7 Security",
    subtitle: "Gated private compound with round-the-clock care",
  },
  {
    id: "nature",
    title: "Peaceful Farm Life",
    subtitle: "Surrounded by green farmland & Western Ghats views",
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
      "Peaceful place, kids loved it! The private pool, badminton court, and wide green lawn kept everyone happy from morning to night.",
    author: "Karthik & Family",
    groupType: "Weekend Family Stay • 12 Guests",
    rating: 5,
  },
  {
    id: "review-2",
    quote:
      "Best family getaway near Coimbatore. So quiet and green, with spotless AC rooms, tasty home-style food, and movie night on the lawn.",
    author: "Priya Narayanan",
    groupType: "Birthday Get-together • 15 Guests",
    rating: 5,
  },
  {
    id: "review-3",
    quote:
      "Truly a farmhouse that feels like home. Waking up to fresh air and endless green fields instead of traffic noise was the reset we needed.",
    author: "Arjun & Friends",
    groupType: "Group Farmhouse Stay • Coimbatore",
    rating: 5,
  },
];

export const ABOUT_STATS = [
  { value: "15+", label: "Guests Capacity" },
  { value: "01 PM / 11 AM", label: "Check-In & Check-Out" },
  { value: "100%", label: "Family & Offsite Ready" },
  { value: "Semmedu", label: "Coimbatore, TN" },
] as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Rooms", href: "#rooms" },
  { label: "Amenities", href: "#amenities" },
  { label: "Contact", href: "#contact" },
] as const;

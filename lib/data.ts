export type UnitType =
  | "Retail unit"
  | "Showroom"
  | "Kiosk"
  | "Cafe or restaurant"
  | "Event space"
  | "Warehouse";

export interface Listing {
  id: string;
  title: string;
  area: string;
  city: string;
  address: string;
  unitType: UnitType;
  sizeSqFt: number;
  pricePerDay: number;
  pricePerWeek: number;
  minTermDays: number;
  maxTermDays: number;
  availableFrom: string;
  availableTo: string;
  footfall: string;
  frontageFt: number;
  description: string;
  features: string[];
  landlord: string;
  verified: boolean;
  hue: number;
  seed: number;
}

export const UNIT_TYPES: UnitType[] = [
  "Retail unit",
  "Showroom",
  "Kiosk",
  "Cafe or restaurant",
  "Event space",
  "Warehouse"
];

export const LISTINGS: Listing[] = [
  {
    id: "soho-corner-retail",
    title: "Corner retail unit on Berwick Street",
    area: "Soho",
    city: "London",
    address: "Berwick Street, Soho, London W1",
    unitType: "Retail unit",
    sizeSqFt: 850,
    pricePerDay: 520,
    pricePerWeek: 3100,
    minTermDays: 3,
    maxTermDays: 90,
    availableFrom: "2026-07-10",
    availableTo: "2026-12-20",
    footfall: "38,000 weekly",
    frontageFt: 24,
    description:
      "Double fronted corner unit in the heart of Soho with floor to ceiling glazing on two elevations. Previously traded as a fashion pop up and a sneaker launch. White box condition with polished concrete floors, track lighting, and a small stock room to the rear. Strong evening and weekend trade from the Berwick Street market crowd.",
    features: [
      "Corner glazing on two elevations",
      "White box condition",
      "Track lighting throughout",
      "Rear stock room",
      "Air conditioning",
      "Step free access"
    ],
    landlord: "Berwick Estates",
    verified: true,
    hue: 158,
    seed: 3
  },
  {
    id: "shoreditch-showroom",
    title: "Warehouse showroom off Redchurch Street",
    area: "Shoreditch",
    city: "London",
    address: "Redchurch Street, Shoreditch, London E2",
    unitType: "Showroom",
    sizeSqFt: 2200,
    pricePerDay: 780,
    pricePerWeek: 4650,
    minTermDays: 7,
    maxTermDays: 180,
    availableFrom: "2026-07-15",
    availableTo: "2027-01-31",
    footfall: "22,000 weekly",
    frontageFt: 18,
    description:
      "Exposed brick warehouse conversion one street back from Redchurch Street. Suits furniture, design, or automotive showroom moments where the space is part of the story. Original steel columns, 4.2 metre ceilings, and a roller shutter loading entrance for large format installs.",
    features: [
      "4.2 metre ceilings",
      "Exposed brick and steel",
      "Roller shutter loading access",
      "Three phase power",
      "Gallery grade lighting",
      "Kitchenette"
    ],
    landlord: "Boundary Property Group",
    verified: true,
    hue: 32,
    seed: 7
  },
  {
    id: "kings-road-boutique",
    title: "Boutique unit on King's Road",
    area: "Chelsea",
    city: "London",
    address: "King's Road, Chelsea, London SW3",
    unitType: "Retail unit",
    sizeSqFt: 640,
    pricePerDay: 610,
    pricePerWeek: 3650,
    minTermDays: 7,
    maxTermDays: 120,
    availableFrom: "2026-08-01",
    availableTo: "2026-12-31",
    footfall: "31,000 weekly",
    frontageFt: 16,
    description:
      "Classic Chelsea boutique with period frontage and a fitted interior that suits jewellery, fashion, and beauty concepts out of the box. Two fitting rooms, fitted cash desk, and secure display cabinets already in place, which keeps fit out cost close to zero for the right brand.",
    features: [
      "Fitted interior, ready to trade",
      "Two fitting rooms",
      "Secure display cabinets",
      "Period shopfront",
      "Alarm and CCTV",
      "Basement storage"
    ],
    landlord: "Cadogan Lane Holdings",
    verified: true,
    hue: 210,
    seed: 11
  },
  {
    id: "covent-garden-kiosk",
    title: "Market kiosk in Covent Garden piazza",
    area: "Covent Garden",
    city: "London",
    address: "The Piazza, Covent Garden, London WC2",
    unitType: "Kiosk",
    sizeSqFt: 120,
    pricePerDay: 240,
    pricePerWeek: 1400,
    minTermDays: 1,
    maxTermDays: 60,
    availableFrom: "2026-07-05",
    availableTo: "2026-11-30",
    footfall: "160,000 weekly",
    frontageFt: 10,
    description:
      "High visibility kiosk position inside one of London's busiest retail destinations. Ideal for sampling, accessories, confectionery, or a single hero product launch. Power, lighting, and lockable shutters included. Trade from day one with no fit out required.",
    features: [
      "Highest footfall on the platform",
      "Lockable shutters",
      "Power and lighting included",
      "Trading licence handled by landlord",
      "Daily terms available",
      "Storage locker nearby"
    ],
    landlord: "Piazza Management Ltd",
    verified: true,
    hue: 268,
    seed: 5
  },
  {
    id: "notting-hill-cafe",
    title: "Fitted cafe on Westbourne Grove",
    area: "Notting Hill",
    city: "London",
    address: "Westbourne Grove, Notting Hill, London W11",
    unitType: "Cafe or restaurant",
    sizeSqFt: 1100,
    pricePerDay: 560,
    pricePerWeek: 3350,
    minTermDays: 14,
    maxTermDays: 180,
    availableFrom: "2026-08-10",
    availableTo: "2027-02-28",
    footfall: "26,000 weekly",
    frontageFt: 20,
    description:
      "Fully fitted cafe with extraction, commercial kitchen, and 28 covers inside plus a licensed terrace for 12. Perfect for a food and beverage residency, a brand cafe takeover, or a chef testing a first permanent format. Landlord open to revenue share structures on longer terms.",
    features: [
      "Commercial kitchen with extraction",
      "28 covers inside, 12 on terrace",
      "Licensed pavement seating",
      "Cold storage",
      "Grease trap compliant",
      "Landlord open to revenue share"
    ],
    landlord: "Grove Hospitality Assets",
    verified: true,
    hue: 14,
    seed: 9
  },
  {
    id: "spitalfields-event",
    title: "Event space beside Spitalfields Market",
    area: "Spitalfields",
    city: "London",
    address: "Brushfield Street, Spitalfields, London E1",
    unitType: "Event space",
    sizeSqFt: 3400,
    pricePerDay: 1150,
    pricePerWeek: 6900,
    minTermDays: 1,
    maxTermDays: 30,
    availableFrom: "2026-07-08",
    availableTo: "2026-10-31",
    footfall: "95,000 weekly",
    frontageFt: 30,
    description:
      "Open plan event space with a private entrance beside Spitalfields Market. Suits product launches, press days, trunk shows, and multi brand markets. Includes a green room, in house rigging points, and an events team on call. Day rates available for launches and activations.",
    features: [
      "Private entrance",
      "Green room",
      "Rigging points",
      "In house AV available",
      "Late licence until 1am",
      "Cloakroom"
    ],
    landlord: "Old Market Estates",
    verified: false,
    hue: 200,
    seed: 13
  },
  {
    id: "marylebone-showroom",
    title: "Gallery showroom on Chiltern Street",
    area: "Marylebone",
    city: "London",
    address: "Chiltern Street, Marylebone, London W1",
    unitType: "Showroom",
    sizeSqFt: 950,
    pricePerDay: 590,
    pricePerWeek: 3500,
    minTermDays: 7,
    maxTermDays: 150,
    availableFrom: "2026-09-01",
    availableTo: "2027-03-31",
    footfall: "18,000 weekly",
    frontageFt: 15,
    description:
      "Quiet luxury positioning on one of Marylebone's most photographed streets. Gallery white walls, oak floors, and museum grade lighting. The right home for watches, eyewear, fragrance, or a designer furniture edit that wants an appointment led feel.",
    features: [
      "Museum grade lighting",
      "Oak flooring",
      "Appointment friendly layout",
      "Discreet rear entrance",
      "Alarm and CCTV",
      "Client WC"
    ],
    landlord: "Chiltern Row Investments",
    verified: true,
    hue: 152,
    seed: 17
  },
  {
    id: "brixton-village-unit",
    title: "Village market unit in Brixton",
    area: "Brixton",
    city: "London",
    address: "Brixton Village, Coldharbour Lane, London SW9",
    unitType: "Retail unit",
    sizeSqFt: 380,
    pricePerDay: 145,
    pricePerWeek: 850,
    minTermDays: 3,
    maxTermDays: 120,
    availableFrom: "2026-07-04",
    availableTo: "2026-12-31",
    footfall: "44,000 weekly",
    frontageFt: 12,
    description:
      "Affordable covered market unit with genuine community footfall, ideal for first time physical retail. Independent brands trade shoulder to shoulder here, and weekend footfall rivals the West End at a fraction of the rent. Open frontage with a lockable shutter.",
    features: [
      "Lowest entry price on the platform",
      "Covered market, trades in all weather",
      "Open frontage",
      "Lockable shutter",
      "Shared waste and cleaning included",
      "Strong weekend trade"
    ],
    landlord: "Village Markets Partnership",
    verified: true,
    hue: 96,
    seed: 21
  },
  {
    id: "hackney-warehouse",
    title: "Studio warehouse off Mare Street",
    area: "Hackney",
    city: "London",
    address: "Mare Street, Hackney, London E8",
    unitType: "Warehouse",
    sizeSqFt: 4800,
    pricePerDay: 690,
    pricePerWeek: 4100,
    minTermDays: 7,
    maxTermDays: 180,
    availableFrom: "2026-07-20",
    availableTo: "2027-06-30",
    footfall: "Destination site",
    frontageFt: 26,
    description:
      "Flexible warehouse floor plate suited to sample sales, immersive brand builds, content production, or archive sales that pull their own audience. Vehicle access straight onto the floor, 5 metre clear height, and power for full production rigs.",
    features: [
      "Vehicle access onto the floor",
      "5 metre clear height",
      "Three phase power",
      "Blackout capable",
      "On site parking for 6 vehicles",
      "24 hour access"
    ],
    landlord: "Mare Street Yards",
    verified: false,
    hue: 240,
    seed: 19
  },
  {
    id: "richmond-high-street",
    title: "High street unit in Richmond",
    area: "Richmond",
    city: "London",
    address: "George Street, Richmond, London TW9",
    unitType: "Retail unit",
    sizeSqFt: 720,
    pricePerDay: 310,
    pricePerWeek: 1850,
    minTermDays: 7,
    maxTermDays: 180,
    availableFrom: "2026-08-15",
    availableTo: "2027-02-15",
    footfall: "29,000 weekly",
    frontageFt: 17,
    description:
      "Prime pitch on Richmond's main retail run with an affluent, loyal local catchment. Recently refurbished to white box with new flooring and lighting. Suits premium homeware, kidswear, wellness, and lifestyle brands testing an affluent village format outside Zone 1.",
    features: [
      "Recently refurbished white box",
      "Affluent catchment",
      "New LED lighting",
      "Rear loading access",
      "Staff WC and kitchenette",
      "Step free access"
    ],
    landlord: "George Street Estates",
    verified: true,
    hue: 176,
    seed: 23
  }
];

export function getListing(id: string): Listing | undefined {
  return LISTINGS.find((l) => l.id === id);
}

export function formatGBP(n: number): string {
  return "\u00A3" + n.toLocaleString("en-GB");
}

export function formatDate(iso: string): string {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

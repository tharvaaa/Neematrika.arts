import { BookingBatch, HardwareOption, MaterialSwatch, MotifOption, Product } from '../types';

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_neematrika_atelier_1796435679372.jpg',
  alt: 'Neematrika Arts curated flat-lay featuring a sage-olive and brushed brass lighter, sculpted stoneware ashtray, pebbled sage mobile purse, and monogrammed AirPods cover on warm travertine.',
};

export const ATELIER_IMAGE = {
  src: '/src/assets/images/atelier_craft_bench_1796435681483.jpg',
  alt: 'Neematrika Arts studio workbench with hand-engraving burins, brass blanks, sage ceramic glaze tiles, and leather swatches.',
};

export const STUDIO_SWATCHES: MaterialSwatch[] = [
  {
    id: 'sage-olive',
    name: 'Sage Olive',
    hex: '#7D8C6E',
    description: 'Signature muted light army green finish',
  },
  {
    id: 'warm-sand',
    name: 'Warm Sand',
    hex: '#D9CEB8',
    description: 'Sun-bleached natural beige tone',
  },
  {
    id: 'muted-moss',
    name: 'Muted Moss',
    hex: '#647356',
    description: 'Deep botanical olive patina',
  },
  {
    id: 'raw-travertine',
    name: 'Raw Cream',
    hex: '#EAE3D2',
    description: 'Soft limestone matte finish',
  },
];

export const HARDWARE_OPTIONS: HardwareOption[] = [
  { id: 'brushed-brass', name: 'Brushed Brass', hex: '#B59B5C' },
  { id: 'antique-bronze', name: 'Antique Bronze', hex: '#7A6848' },
  { id: 'olive-steel', name: 'Matte Olive Steel', hex: '#546148' },
];

export const MOTIF_OPTIONS: MotifOption[] = [
  { id: 'botanical', name: 'Botanical Linework', extraCost: 120 },
  { id: 'crest', name: 'Minimal Studio Crest', extraCost: 100 },
  { id: 'geometric', name: 'Geometric Arc', extraCost: 75 },
  { id: 'clean', name: 'Clean Unmarked', extraCost: 0 },
];

export const BOOKING_BATCHES: BookingBatch[] = [
  {
    id: 'batch-standard',
    label: 'Batch I · Standard Craft',
    shipDate: 'Dispatches Dec 14',
    extraCost: 0,
  },
  {
    id: 'batch-winter',
    label: 'Batch II · Holiday Reserve',
    shipDate: 'Dispatches Dec 21',
    extraCost: 0,
  },
  {
    id: 'batch-express',
    label: 'Express Atelier Slot',
    shipDate: 'Dispatches Dec 08',
    extraCost: 130,
  },
];

export const CATALOG_PRODUCTS: Product[] = [
  {
    id: 'nma-lighter-01',
    name: 'Botanical Brass & Sage Lighter',
    category: 'Lighters',
    basePrice: 750,
    turnaround: '4–6 Days Craft',
    editionNote: 'Hand-Engraved Brass Core',
    description:
      'Refillable solid brass pocket lighter sleeved in matte light army-green enamel with deep precision line engraving.',
    craftDetails:
      'Machined hinge mechanism, wind-guarded chimney, and hand-burnished botanical or monogram engraving.',
    image: '/src/assets/images/product_custom_lighter_1796435680037.jpg',
    imageAlt:
      'Matte sage-olive and brushed antique brass pocket lighter with botanical line engraving on warm beige travertine.',
    fitOptions: ['Classic Flip Wick', 'Dual-Jet Butane Insert', 'Slim Dress Profile'],
    swatches: STUDIO_SWATCHES,
    hardwareOptions: HARDWARE_OPTIONS,
    supportsMonogram: true,
    monogramLabel: 'Lid / Body Engraving (up to 12 chars)',
  },
  {
    id: 'nma-ashtray-02',
    name: 'Sculpted Sage Stoneware Ashtray',
    category: 'Ashtrays',
    basePrice: 950,
    turnaround: '6–8 Days Firing',
    editionNote: 'Wheel-Thrown Ceramic',
    description:
      'High-fired speckled sage-olive stoneware dish finished with an unglazed warm sand rim and hand-fitted brass rests.',
    craftDetails:
      'Kiln-fired at 1240°C for stain-proof durability with weighted base felt and custom underside or rim stamping.',
    image: '/src/assets/images/product_custom_ashtray_1796435680161.jpg',
    imageAlt:
      'Handcrafted speckled sage-olive glazed ceramic ashtray with raw beige rim and brass rest grooves.',
    fitOptions: ['Tabletop 14cm (2 Rests)', 'Lounge Hearth 18cm (4 Rests)', 'Covered Travel Bowl'],
    swatches: STUDIO_SWATCHES,
    hardwareOptions: HARDWARE_OPTIONS,
    supportsMonogram: true,
    monogramLabel: 'Rim / Brass Stamp (up to 10 chars)',
  },
  {
    id: 'nma-purse-03',
    name: 'Pebbled Olive Crossbody Mobile Purse',
    category: 'Mobile Purses',
    basePrice: 1250,
    turnaround: '7–10 Days Saddle Stitch',
    editionNote: 'Full-Grain Vegetable Leather',
    description:
      'Structured vertical mobile pouch crafted in supple sage-olive pebbled leather with warm beige edge painting and card slots.',
    craftDetails:
      'Hand-waxed linen thread stitching, detachable adjustable strap, microfiber lining, and blind-debossed initials.',
    image: '/src/assets/images/product_mobile_purse_1796435681366.jpg',
    imageAlt:
      'Structured sage-olive pebbled leather crossbody mobile phone purse with warm beige piping and brass clasp.',
    fitOptions: ['Universal 6.9" Pro Max', 'Compact 6.3" Pro', 'Dual-Compartment Wallet Edition'],
    swatches: STUDIO_SWATCHES,
    hardwareOptions: HARDWARE_OPTIONS,
    supportsMonogram: true,
    monogramLabel: 'Front Flap Blind / Gold Foil Monogram',
  },
  {
    id: 'nma-airpods-04',
    name: 'Monogrammed Sage AirPods Cover',
    category: 'AirPods Covers',
    basePrice: 500,
    turnaround: '3–5 Days Craft',
    editionNote: 'Hand-Skived Leather & Suede',
    description:
      'Precision-molded protective AirPods sleeve wrapped in tactile olive-sage leather with warm cream suede interior and brass clasp.',
    craftDetails:
      'Full wireless charging pass-through, reinforced hinge tab, solid brass swivel carabiner, and crisp debossed monogram.',
    image: '/src/assets/images/product_airpods_cover_1796435681357.jpg',
    imageAlt:
      'Textured sage-olive leather protective AirPods cover with warm beige suede lining and antique brass clasp.',
    fitOptions: ['AirPods Pro (1st & 2nd Gen)', 'AirPods 4 (ANC & Standard)', 'AirPods 3rd Gen'],
    swatches: STUDIO_SWATCHES,
    hardwareOptions: HARDWARE_OPTIONS,
    supportsMonogram: true,
    monogramLabel: 'Case Front Initials (up to 4 chars)',
  },
];

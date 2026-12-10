import { ARCHITECTURAL_IMAGES } from './business';

export type PropertyCategory =
  | 'Residential'
  | 'Commercial'
  | 'Land'
  | 'Luxury Properties'
  | 'Rental Properties';

export const PROPERTY_CATEGORIES: PropertyCategory[] = [
  'Residential',
  'Commercial',
  'Land',
  'Luxury Properties',
  'Rental Properties',
];

export interface VerifiedPropertyListing {
  id: string;
  title: string;
  category: PropertyCategory;
  locationLabel: string;
  summary: string;
  images: {
    src: string;
    alt: string;
  }[];
  highlights: string[];
}

/**
 * Verified active property listings supplied by the agency.
 * Remains intentionally empty until the business owner supplies verified listing details,
 * pricing, addresses, land sizes, and availability.
 */
export const VERIFIED_PROPERTIES: VerifiedPropertyListing[] = [];

export interface IllustrativeCategoryPreview {
  id: string;
  category: PropertyCategory;
  title: string;
  description: string;
  acquisitionFocus: string[];
  images: {
    src: string;
    alt: string;
    caption: string;
  }[];
}

export const ILLUSTRATIVE_CATEGORY_PREVIEWS: IllustrativeCategoryPreview[] = [
  {
    id: 'scope-residential',
    category: 'Residential',
    title: 'Residential Homes & Family Residences',
    description:
      'Buying and selling representation for detached houses, modern duplexes, and residential estate homes. Contact our office for currently verified residential availability.',
    acquisitionFocus: ['Buying agent services', "Seller's agent services", 'Home & abroad enquiries'],
    images: [
      {
        src: ARCHITECTURAL_IMAGES.modernDuplex,
        alt: 'Illustrative architectural visual of a contemporary family duplex',
        caption: 'Illustrative residential exterior — contact agency for verified homes',
      },
      {
        src: ARCHITECTURAL_IMAGES.interiorHall,
        alt: 'Illustrative architectural visual of a modern residential living interior',
        caption: 'Illustrative residential interior — contact agency for verified homes',
      },
    ],
  },
  {
    id: 'scope-commercial',
    category: 'Commercial',
    title: 'Commercial Buildings & Business Premises',
    description:
      'Dedicated commercial property buying and sales support for corporate offices, retail spaces, and mixed-use commercial opportunities.',
    acquisitionFocus: ['Commercial buying & sales', 'Property sales management', 'Direct briefings'],
    images: [
      {
        src: ARCHITECTURAL_IMAGES.commercialTower,
        alt: 'Illustrative architectural visual of a modern commercial office building',
        caption: 'Illustrative commercial structure — contact agency for verified options',
      },
    ],
  },
  {
    id: 'scope-land',
    category: 'Land',
    title: 'Land Sales & Leasing Opportunities',
    description:
      'Advisory for land leasing and sales across residential, commercial, and development corridors. Exact plot measurements and documentation are shared directly upon enquiry.',
    acquisitionFocus: ['Land leasing and sales', 'Property development', 'Site inspection bookings'],
    images: [
      {
        src: ARCHITECTURAL_IMAGES.landDevelopment,
        alt: 'Illustrative architectural visual of surveyed residential and commercial land',
        caption: 'Illustrative land parcel — contact agency for verified land availability',
      },
    ],
  },
  {
    id: 'scope-luxury',
    category: 'Luxury Properties',
    title: 'Luxury Residences & Prime Estates',
    description:
      'Discreet luxury property buying and sales services for prime architectural homes locally and abroad.',
    acquisitionFocus: ['Luxury property buying & sales', 'Private viewings', 'Diaspora representation'],
    images: [
      {
        src: ARCHITECTURAL_IMAGES.heroEstate,
        alt: 'Illustrative architectural visual of a contemporary luxury residence',
        caption: 'Illustrative luxury residence — contact agency for current mandates',
      },
      {
        src: ARCHITECTURAL_IMAGES.interiorHall,
        alt: 'Illustrative architectural visual of a double-height luxury living space',
        caption: 'Illustrative architectural interior — contact agency for current mandates',
      },
    ],
  },
  {
    id: 'scope-rentals',
    category: 'Rental Properties',
    title: 'Residential & Commercial Rentals',
    description:
      'Property rentals and ongoing property management tailored for tenants and property owners seeking dependable stewardship.',
    acquisitionFocus: ['Property rentals', 'Property management', 'Long-term leasing support'],
    images: [
      {
        src: ARCHITECTURAL_IMAGES.estateApartments,
        alt: 'Illustrative architectural visual of a modern apartment development',
        caption: 'Illustrative apartment complex — contact agency for current rental availability',
      },
    ],
  },
];

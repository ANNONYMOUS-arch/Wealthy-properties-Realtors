import { ARCHITECTURAL_IMAGES } from './business';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: string;
  summary: string;
  scope: string[];
  image?: string;
  imageAlt?: string;
}

export const AGENCY_SERVICES: ServiceItem[] = [
  {
    id: 'residential-sales',
    number: '01',
    title: 'Residential Property Sales',
    category: 'Home Acquisition & Sales',
    summary:
      'Dedicated advisory for individuals and families buying or selling private residences, duplexes, and estate homes locally and across borders.',
    scope: [
      'Residential acquisition guidance',
      'Buyer viewing coordination',
      'Private sale representation',
    ],
    image: ARCHITECTURAL_IMAGES.modernDuplex,
    imageAlt: 'Illustrative architectural visual of a contemporary two-storey residential duplex',
  },
  {
    id: 'commercial-sales',
    number: '02',
    title: 'Commercial Property Sales',
    category: 'Commercial Real Estate',
    summary:
      'Commercial property buying and sales support for retail spaces, office premises, and income-producing commercial assets.',
    scope: [
      'Commercial buying representation',
      'Commercial asset sales support',
      'Site suitability briefings',
    ],
    image: ARCHITECTURAL_IMAGES.commercialTower,
    imageAlt: 'Illustrative architectural visual of a modern glass-and-stone commercial building',
  },
  {
    id: 'land-leasing-sales',
    number: '03',
    title: 'Land Sales and Leasing',
    category: 'Land Advisory',
    summary:
      'Structured assistance for acquiring, selling, or leasing residential, commercial, and development land parcels.',
    scope: [
      'Land sales brokerage',
      'Long-term & commercial land leasing',
      'Physical site inspection scheduling',
    ],
    image: ARCHITECTURAL_IMAGES.landDevelopment,
    imageAlt: 'Illustrative architectural visual of surveyed estate land with paved road access',
  },
  {
    id: 'luxury-services',
    number: '04',
    title: 'Luxury Property Services',
    category: 'Prime Residences',
    summary:
      'Discreet luxury property buying and sales representation tailored for discerning residential buyers and sellers at home and abroad.',
    scope: [
      'Private luxury property sourcing',
      'Tailored seller representation',
      'Diaspora acquisition coordination',
    ],
    image: ARCHITECTURAL_IMAGES.heroEstate,
    imageAlt: 'Illustrative architectural visual of a contemporary luxury villa at twilight',
  },
  {
    id: 'property-rentals',
    number: '05',
    title: 'Property Rentals',
    category: 'Leasing & Tenancy',
    summary:
      'Connecting qualified tenants with residential apartments, family homes, and commercial spaces suited to their operational or living needs.',
    scope: [
      'Residential & apartment lettings',
      'Commercial space leasing',
      'Tenant viewing & placement support',
    ],
    image: ARCHITECTURAL_IMAGES.estateApartments,
    imageAlt: 'Illustrative architectural visual of an upscale residential apartment complex',
  },
  {
    id: 'property-management',
    number: '06',
    title: 'Property Management',
    category: 'Asset Stewardship',
    summary:
      'Ongoing property management and property sales management designed to protect asset condition, coordinate occupancy, and streamline ownership.',
    scope: [
      'Property management oversight',
      'Property sales management',
      'Owner coordination for diaspora clients',
    ],
    image: ARCHITECTURAL_IMAGES.interiorHall,
    imageAlt: 'Illustrative architectural visual of a sunlit modern residential interior hall',
  },
  {
    id: 'investment-assistance',
    number: '07',
    title: 'Real Estate Investment Assistance',
    category: 'Investment Advisory',
    summary:
      'Guided property investing support helping local and diaspora clients evaluate residential, land, and commercial opportunities.',
    scope: [
      'Opportunity identification',
      'Acquisition strategy discussions',
      'Portfolio diversification support',
    ],
  },
  {
    id: 'property-development',
    number: '08',
    title: 'Property Development',
    category: 'Development Advisory',
    summary:
      'Advisory and brokerage support across residential and mixed-use property development initiatives from land sourcing to market release.',
    scope: [
      'Development land sourcing',
      'Project sales structuring',
      'Market positioning support',
    ],
  },
  {
    id: 'buying-selling-agency',
    number: '09',
    title: 'Buying and Selling Agency Services',
    category: 'Client Representation',
    summary:
      "Full buying agent services and seller's agent services ensuring clear communication, structured inspections, and smooth transaction progression.",
    scope: [
      'Dedicated buying agent representation',
      "Dedicated seller's agent representation",
      'Direct negotiation facilitation',
    ],
  },
  {
    id: 'foreclosed-sales',
    number: '10',
    title: 'Foreclosed Property Sales',
    category: 'Specialised Sales',
    summary:
      'Structured guidance for clients exploring foreclosed property sales and distressed asset acquisition opportunities.',
    scope: [
      'Foreclosed asset enquiries',
      'Viewing & briefing coordination',
      'Direct sales agency support',
    ],
  },
];

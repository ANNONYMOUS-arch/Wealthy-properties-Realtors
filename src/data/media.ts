import { ARCHITECTURAL_IMAGES } from './business';

export type MediaFilterCategory = 'All' | 'Property Walkthroughs' | 'Project Photography' | 'Architectural Spaces';

export interface VideoSlotItem {
  id: string;
  slotNumber: string;
  title: string;
  category: 'Property Walkthroughs';
  description: string;
  posterImage: string;
  posterAlt: string;
  /**
   * Owner configuration field: add an .mp4 URL or embed URL from the agency's
   * Google Business Profile videos to activate direct streaming playback.
   */
  videoUrl: string | null;
  statusLabel: string;
}

export interface ArchitecturalPhotoItem {
  id: string;
  title: string;
  category: 'Project Photography' | 'Architectural Spaces';
  caption: string;
  src: string;
  alt: string;
  isIllustrativeReference: boolean;
}

export const VIDEO_GALLERY_SLOTS: VideoSlotItem[] = [
  {
    id: 'gbp-video-slot-1',
    slotNumber: 'Video Slot 01',
    title: 'Google Business Profile Walkthrough Slot',
    category: 'Property Walkthroughs',
    description:
      'Reserved slot for verified exterior and interior property tour footage from the Wealth Properties Realtors Google Business Profile.',
    posterImage: ARCHITECTURAL_IMAGES.heroEstate,
    posterAlt: 'Illustrative architectural visual representing residential video walkthrough slot 01',
    videoUrl: null,
    statusLabel: 'Awaiting agency video upload · Local preview supported',
  },
  {
    id: 'gbp-video-slot-2',
    slotNumber: 'Video Slot 02',
    title: 'Estate & Land Inspection Footage Slot',
    category: 'Property Walkthroughs',
    description:
      'Reserved slot for site inspection clips, access road overviews, and land development briefings recorded by the agency.',
    posterImage: ARCHITECTURAL_IMAGES.landDevelopment,
    posterAlt: 'Illustrative architectural visual representing land inspection video slot 02',
    videoUrl: null,
    statusLabel: 'Awaiting agency video upload · Local preview supported',
  },
  {
    id: 'gbp-video-slot-3',
    slotNumber: 'Video Slot 03',
    title: 'Commercial & Apartment Tour Slot',
    category: 'Property Walkthroughs',
    description:
      'Reserved slot for commercial building walkthroughs and apartment complex video tours shared with prospective buyers and tenants.',
    posterImage: ARCHITECTURAL_IMAGES.commercialTower,
    posterAlt: 'Illustrative architectural visual representing commercial walkthrough video slot 03',
    videoUrl: null,
    statusLabel: 'Awaiting agency video upload · Local preview supported',
  },
];

export const ARCHITECTURAL_GALLERY_ITEMS: ArchitecturalPhotoItem[] = [
  {
    id: 'arch-ref-1',
    title: 'Contemporary Villa Architecture',
    category: 'Architectural Spaces',
    caption: 'Illustrative architectural reference — luxury residential concept',
    src: ARCHITECTURAL_IMAGES.heroEstate,
    alt: 'Illustrative architectural visual of a contemporary luxury residential estate',
    isIllustrativeReference: true,
  },
  {
    id: 'arch-ref-2',
    title: 'Double-Height Living Interior',
    category: 'Architectural Spaces',
    caption: 'Illustrative architectural reference — interior lighting and stone finishes',
    src: ARCHITECTURAL_IMAGES.interiorHall,
    alt: 'Illustrative architectural visual of a double-height modern residential living room',
    isIllustrativeReference: true,
  },
  {
    id: 'arch-ref-3',
    title: 'Modern Urban Duplex',
    category: 'Architectural Spaces',
    caption: 'Illustrative architectural reference — residential duplex design',
    src: ARCHITECTURAL_IMAGES.modernDuplex,
    alt: 'Illustrative architectural visual of a modern two-storey residential duplex',
    isIllustrativeReference: true,
  },
  {
    id: 'arch-ref-4',
    title: 'Commercial Glass & Stone Facade',
    category: 'Architectural Spaces',
    caption: 'Illustrative architectural reference — commercial office development',
    src: ARCHITECTURAL_IMAGES.commercialTower,
    alt: 'Illustrative architectural visual of a contemporary commercial building',
    isIllustrativeReference: true,
  },
  {
    id: 'arch-ref-5',
    title: 'Courtyard Apartment Residences',
    category: 'Architectural Spaces',
    caption: 'Illustrative architectural reference — multi-unit residential complex',
    src: ARCHITECTURAL_IMAGES.estateApartments,
    alt: 'Illustrative architectural visual of a modern residential apartment courtyard',
    isIllustrativeReference: true,
  },
  {
    id: 'arch-ref-6',
    title: 'Surveyed Development Corridor',
    category: 'Architectural Spaces',
    caption: 'Illustrative architectural reference — road-accessible land parcel',
    src: ARCHITECTURAL_IMAGES.landDevelopment,
    alt: 'Illustrative architectural visual of surveyed estate land with paved road access',
    isIllustrativeReference: true,
  },
];

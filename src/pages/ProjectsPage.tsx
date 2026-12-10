import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ChevronLeft, ChevronRight, Camera, Info, Phone, ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { VideoGallery } from '../components/VideoGallery';
import { ArchitecturalImage } from '../components/ArchitecturalImage';
import {
  VIDEO_GALLERY_SLOTS,
  ARCHITECTURAL_GALLERY_ITEMS,
  MediaFilterCategory,
  ArchitecturalPhotoItem,
} from '../data/media';
import { BUSINESS_INFO } from '../data/business';

const MEDIA_FILTERS: MediaFilterCategory[] = [
  'All',
  'Property Walkthroughs',
  'Project Photography',
  'Architectural Spaces',
];

export function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<MediaFilterCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const showVideos = activeFilter === 'All' || activeFilter === 'Property Walkthroughs';
  const showProjectPhotos = activeFilter === 'All' || activeFilter === 'Project Photography';
  const showArchitectural = activeFilter === 'All' || activeFilter === 'Architectural Spaces';

  const activePhoto: ArchitecturalPhotoItem | null =
    lightboxIndex !== null ? ARCHITECTURAL_GALLERY_ITEMS[lightboxIndex] ?? null : null;

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % ARCHITECTURAL_GALLERY_ITEMS.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + ARCHITECTURAL_GALLERY_ITEMS.length) %
              ARCHITECTURAL_GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex]);

  return (
    <>
      <SeoHead
        title="Projects & Videos | Wealth Properties Realtors / Home & Abroad"
        description="Media gallery for Wealth Properties Realtors / Home & Abroad featuring Google Business Profile video walkthrough slots and architectural photography."
      />

      {/* Page Header */}
      <section className="bg-[#0B1B34] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#E5C158]">
            Media &amp; Portfolio Showcase
          </p>
          <h1 className="mt-3 font-editorial text-4xl sm:text-5xl font-semibold text-white max-w-3xl">
            Projects &amp; Video Walkthroughs
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Dedicated media gallery built for genuine Wealth Properties Realtors Google Business Profile video walkthroughs, site inspections, and verified project photography.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-wrap items-center justify-between gap-4">
          <div role="tablist" aria-label="Media gallery filters" className="flex flex-wrap gap-2">
            {MEDIA_FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  activeFilter === filter
                    ? 'bg-[#0B1B34] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-[#0B1B34]'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
          <p className="text-xs text-slate-500 flex items-center gap-1.5">
            <Info className="w-4 h-4 text-[#8C6207] shrink-0" />
            <span>Stock visuals are marked as illustrative references, never as completed agency projects.</span>
          </p>
        </div>
      </section>

      {/* Section 1: Video Gallery & Walkthrough Slots */}
      {showVideos && (
        <section className="py-16 sm:py-20 bg-[#F9FAFB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="pb-10 border-b border-slate-200 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#8C6207]">
                Google Business Profile Media
              </p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1B34]">
                Video Gallery &amp; Property Walkthroughs
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Responsive video showcase prepared for genuine agency walkthrough clips. Click any slot to open the media player or test a local video walkthrough directly.
              </p>
            </div>

            <div className="mt-10">
              <VideoGallery slots={VIDEO_GALLERY_SLOTS} />
            </div>
          </div>
        </section>
      )}

      {/* Section 2: Project Image Gallery Ready State */}
      {showProjectPhotos && (
        <section className="py-14 sm:py-16 bg-white border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#F9FAFB] border border-slate-200 p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#8C6207]">
                  <Camera className="w-4 h-4" />
                  <span>Genuine Project Photography</span>
                </div>
                <h2 className="mt-2 font-editorial text-2xl sm:text-3xl font-semibold text-[#0B1B34]">
                  Verified Site &amp; Project Archive
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  To uphold strict authenticity, no illustrative stock photographs are presented as completed {BUSINESS_INFO.brandMark} developments. Verified site photographs and on-location inspections can be added directly into{' '}
                  <code className="text-xs bg-slate-200/70 px-1.5 py-0.5 text-[#0B1B34]">
                    src/data/media.ts
                  </code>{' '}
                  or requested directly from our team.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#0B1B34] text-white hover:bg-[#152A4D] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#E5C158]" />
                  <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <Link
                  to="/contact?type=Property%20Development"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold border border-[#0B1B34] text-[#0B1B34] hover:bg-white transition-colors"
                >
                  <span>Request Project Briefings</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Section 3: Architectural Photography Reference Grid */}
      {showArchitectural && (
        <section className="py-16 sm:py-20 bg-white border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="pb-10 border-b border-slate-200 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#8C6207]">
                Illustrative Visual Reference
              </p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1B34]">
                Architectural Photography Gallery
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Illustrative architectural studies depicting residential, commercial, apartment, and land typologies. Select any frame to inspect full-screen.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {ARCHITECTURAL_GALLERY_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group text-left bg-white border border-slate-200 overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8860B]"
                >
                  <div className="aspect-[4/3] w-full bg-[#0B1B34] overflow-hidden">
                    <ArchitecturalImage
                      src={item.src}
                      alt={item.alt}
                      fallbackTitle={item.title}
                      illustrativeLabel="Illustrative reference"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-medium text-[#8C6207]">{item.category}</p>
                    <h3 className="mt-1 font-editorial text-xl font-semibold text-[#0B1B34]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">{item.caption}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Fullscreen Photo Lightbox */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-[#0B1B34]/95 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 w-11 h-11 bg-white/10 text-white hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex(
                (lightboxIndex - 1 + ARCHITECTURAL_GALLERY_ITEMS.length) %
                  ARCHITECTURAL_GALLERY_ITEMS.length
              );
            }}
            aria-label="Previous image"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 bg-white/10 text-white hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            className="max-w-5xl w-full bg-[#0B1B34] border border-white/15 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[16/10] w-full bg-black">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="px-6 py-4 bg-[#0B1B34] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-white/15">
              <div>
                <h3 className="font-editorial text-xl font-semibold">{activePhoto.title}</h3>
                <p className="text-xs text-slate-300">{activePhoto.caption}</p>
              </div>
              <span className="text-xs text-[#E5C158] tabular-nums">
                {lightboxIndex + 1} / {ARCHITECTURAL_GALLERY_ITEMS.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex + 1) % ARCHITECTURAL_GALLERY_ITEMS.length);
            }}
            aria-label="Next image"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 bg-white/10 text-white hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { ArchitecturalImage } from './ArchitecturalImage';

export interface PropertyGalleryImage {
  src: string;
  alt: string;
  caption?: string;
}

interface PropertyCardProps {
  title: string;
  category: string;
  metaText: string;
  description: string;
  highlights: string[];
  images: PropertyGalleryImage[];
  illustrativeNotice?: string;
  enquiryType?: string;
  ctaLabel?: string;
}

export function PropertyCard({
  title,
  category,
  metaText,
  description,
  highlights,
  images,
  illustrativeNotice,
  enquiryType,
  ctaLabel = 'Enquire for Availability',
}: PropertyCardProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const totalImages = images.length;
  const currentImage = images[activeIndex] ?? images[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? totalImages - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === totalImages - 1 ? 0 : prev + 1));
  };

  const contactUrl = enquiryType
    ? `/contact?type=${encodeURIComponent(enquiryType)}`
    : '/contact';

  return (
    <article className="bg-white border border-slate-200 flex flex-col overflow-hidden transition-shadow duration-200 hover:shadow-md">
      {/* Interactive Image Gallery Frame */}
      <div className="relative aspect-[4/3] w-full bg-[#0B1B34] overflow-hidden group">
        {currentImage && (
          <ArchitecturalImage
            src={currentImage.src}
            alt={currentImage.alt}
            fallbackTitle={title}
            illustrativeLabel={illustrativeNotice}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        )}

        {totalImages > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous gallery image"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#0B1B34]/80 text-white hover:bg-[#0B1B34] flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next gallery image"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#0B1B34]/80 text-white hover:bg-[#0B1B34] flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5 bg-[#0B1B34]/80 px-2.5 py-1">
              {images.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`View image ${index + 1} of ${totalImages}`}
                  className={`h-1.5 transition-all ${
                    index === activeIndex ? 'w-5 bg-[#E5C158]' : 'w-2 bg-white/50 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Card Body */}
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
          <span className="text-[#8C6207] font-semibold">{category}</span>
          <span aria-hidden="true">·</span>
          <span>{metaText}</span>
        </div>

        <h3 className="mt-2.5 font-editorial text-2xl font-semibold text-[#0B1B34] leading-snug">
          {title}
        </h3>

        <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
          {description}
        </p>

        {highlights.length > 0 && (
          <ul className="mt-4 pt-4 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="w-1 h-1 bg-[#B8860B] shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 pt-4 border-t border-slate-100">
          <Link
            to={contactUrl}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1B34] hover:text-[#8C6207] transition-colors whitespace-nowrap"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}

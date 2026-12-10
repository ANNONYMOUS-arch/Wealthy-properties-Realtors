import { useState, useEffect, ChangeEvent } from 'react';
import { Link } from 'react-router-dom';
import { Play, X, Film, Upload, Phone } from 'lucide-react';
import { VideoSlotItem } from '../data/media';
import { BUSINESS_INFO } from '../data/business';
import { ArchitecturalImage } from './ArchitecturalImage';

interface VideoGalleryProps {
  slots: VideoSlotItem[];
}

export function VideoGallery({ slots }: VideoGalleryProps) {
  const [activeSlot, setActiveSlot] = useState<VideoSlotItem | null>(null);
  const [localVideoUrls, setLocalVideoUrls] = useState<Record<string, string>>({});

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveSlot(null);
      }
    };
    if (activeSlot) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSlot]);

  useEffect(() => {
    return () => {
      Object.values(localVideoUrls).forEach((url) => {
        URL.revokeObjectURL(url);
      });
    };
  }, [localVideoUrls]);

  const handleLocalFileChange = (slotId: string, event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setLocalVideoUrls((prev) => {
      if (prev[slotId]) {
        URL.revokeObjectURL(prev[slotId]);
      }
      return { ...prev, [slotId]: objectUrl };
    });
  };

  const getPlaybackUrl = (slot: VideoSlotItem) => {
    return localVideoUrls[slot.id] || slot.videoUrl;
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {slots.map((slot) => {
          const playbackUrl = getPlaybackUrl(slot);
          return (
            <article
              key={slot.id}
              className="bg-white border border-slate-200 flex flex-col overflow-hidden"
            >
              <div className="relative aspect-video bg-[#0B1B34] overflow-hidden group">
                {playbackUrl ? (
                  <video
                    src={playbackUrl}
                    poster={slot.posterImage}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <>
                    <ArchitecturalImage
                      src={slot.posterImage}
                      alt={slot.posterAlt}
                      fallbackTitle={slot.title}
                      illustrativeLabel="Slot preview visual"
                      className="w-full h-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-[#0B1B34]/45 flex items-center justify-center">
                      <button
                        type="button"
                        onClick={() => setActiveSlot(slot)}
                        aria-label={`Open ${slot.title}`}
                        className="w-14 h-14 bg-[#0B1B34]/90 border border-[#C69736] text-white hover:bg-[#C69736] hover:text-[#0B1B34] flex items-center justify-center transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-white"
                      >
                        <Play className="w-5 h-5 ml-0.5" />
                      </button>
                    </div>
                  </>
                )}
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-[#8C6207]">{slot.slotNumber}</span>
                  <span aria-hidden="true">·</span>
                  <span>{slot.category}</span>
                </div>
                <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#0B1B34]">
                  {slot.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                  {slot.description}
                </p>
                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">
                    {playbackUrl ? 'Video stream ready' : slot.statusLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveSlot(slot)}
                    className="text-xs font-semibold text-[#0B1B34] hover:text-[#8C6207] whitespace-nowrap shrink-0 underline underline-offset-4"
                  >
                    {playbackUrl ? 'Expand Player' : 'Configure / Preview'}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Responsive Video Playback & Preview Modal */}
      {activeSlot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
          className="fixed inset-0 z-50 bg-[#0B1B34]/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveSlot(null)}
        >
          <div
            className="w-full max-w-4xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-white">
              <div>
                <p className="text-xs font-medium text-[#8C6207]">{activeSlot.slotNumber}</p>
                <h3
                  id="video-modal-title"
                  className="font-editorial text-2xl font-semibold text-[#0B1B34]"
                >
                  {activeSlot.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveSlot(null)}
                aria-label="Close video modal"
                className="w-10 h-10 flex items-center justify-center text-slate-600 hover:text-[#0B1B34] hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-video bg-[#0B1B34] relative">
              {getPlaybackUrl(activeSlot) ? (
                <video
                  src={getPlaybackUrl(activeSlot)!}
                  poster={activeSlot.posterImage}
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full object-contain bg-black"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-center p-8 text-white">
                  <Film className="w-12 h-12 text-[#E5C158] mb-4" strokeWidth={1.5} />
                  <h4 className="font-editorial text-2xl sm:text-3xl font-semibold text-white">
                    Google Business Profile Video Slot Ready
                  </h4>
                  <p className="mt-3 max-w-lg text-sm text-slate-300 leading-relaxed">
                    No unverified stock video is substituted here. The agency owner can bind a verified property tour video URL in{' '}
                    <code className="text-[#E5C158]">src/data/media.ts</code> or preview a local video file directly below.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                    <label className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#C69736] text-[#0B1B34] hover:bg-[#D4AF37] cursor-pointer transition-colors">
                      <Upload className="w-4 h-4" />
                      <span>Preview Local Video File</span>
                      <input
                        type="file"
                        accept="video/*"
                        className="sr-only"
                        onChange={(e) => handleLocalFileChange(activeSlot.id, e)}
                      />
                    </label>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium border border-white/30 text-white hover:bg-white/10 transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Request Tour: {BUSINESS_INFO.phoneDisplay}</span>
                    </a>
                  </div>
                </div>
              )}
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-600">
              <span>{activeSlot.description}</span>
              <Link
                to="/contact?type=Property%20Walkthrough%20Request"
                className="font-semibold text-[#0B1B34] hover:text-[#8C6207] whitespace-nowrap shrink-0"
              >
                Request Live Property Viewing →
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

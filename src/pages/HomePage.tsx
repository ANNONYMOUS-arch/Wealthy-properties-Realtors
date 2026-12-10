import { Link } from 'react-router-dom';
import { ArrowRight, Phone, MapPin, Star, Building2 } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ArchitecturalImage } from '../components/ArchitecturalImage';
import { PropertyCard } from '../components/PropertyCard';
import { ARCHITECTURAL_IMAGES, BUSINESS_INFO } from '../data/business';
import { ILLUSTRATIVE_CATEGORY_PREVIEWS } from '../data/properties';

export function HomePage() {
  const featuredShowcase = ILLUSTRATIVE_CATEGORY_PREVIEWS.slice(0, 3);

  return (
    <>
      <SeoHead
        title="Wealth Properties Realtors / Home & Abroad | Real Estate in Anambra State"
        description="Wealth Properties Realtors / Home & Abroad at No. 1 Echie Nnebo Drive, Nkwelle Ezunaka, Anambra State. Residential, commercial, land, luxury, rental, and management services."
      />

      {/* Hero Section */}
      <section className="relative bg-[#0B1B34] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={ARCHITECTURAL_IMAGES.heroEstate}
            alt="Illustrative contemporary residential estate at twilight"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0B1B34]/95 via-[#0B1B34]/80 to-[#0B1B34]/45"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium tracking-widest uppercase text-[#E5C158]">
              {BUSINESS_INFO.name}
            </p>
            <h1 className="mt-4 font-editorial text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold leading-[1.08] text-white tracking-tight">
              Property Opportunities at Home &amp; Abroad
            </h1>
            <p className="mt-6 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              A trusted real estate agency in Nkwelle Ezunaka, Anambra State, Nigeria—guiding private buyers, sellers, landlords, tenants, and investors across residential, commercial, land, and luxury property transactions.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/properties"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold bg-[#C69736] text-[#0B1B34] hover:bg-[#D4AF37] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Explore Properties</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold border border-white/40 text-white hover:bg-white/10 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Contact Us</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Trust & Location Strip */}
      <section aria-label="Agency summary details" className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div className="flex items-start gap-3">
              <Star className="w-5 h-5 text-[#B8860B] fill-[#B8860B] mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-medium text-slate-500">Google Business Rating</p>
                <p className="mt-0.5 text-sm font-semibold text-[#0B1B34] tabular-nums">
                  {BUSINESS_INFO.rating} ({BUSINESS_INFO.reviewCount} reviews)
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#0B1B34] mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-medium text-slate-500">Agency Office</p>
                <p className="mt-0.5 text-sm font-semibold text-[#0B1B34]">
                  No. 1 Echie Nnebo Drive, Nkwelle Ezunaka
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#0B1B34] mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-medium text-slate-500">Direct Telephone</p>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="mt-0.5 block text-sm font-semibold text-[#0B1B34] hover:text-[#8C6207] tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Building2 className="w-5 h-5 text-[#0B1B34] mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-medium text-slate-500">Advisory Reach</p>
                <p className="mt-0.5 text-sm font-semibold text-[#0B1B34]">
                  Anambra State &amp; Diaspora Clients
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services Asymmetric Bento Section */}
      <section className="py-16 sm:py-24 bg-[#F9FAFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-slate-200">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#8C6207]">
                Core Advisory Disciplines
              </p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1B34]">
                Dedicated Real Estate Representation
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Whether acquiring family residences, leasing commercial space, securing land, or overseeing an asset portfolio from abroad, our agency structures every step around clear client interests.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1B34] hover:text-[#8C6207] whitespace-nowrap shrink-0"
            >
              <span>View All 10 Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Marquee Card 1 */}
            <div className="lg:col-span-7 bg-white border border-slate-200 flex flex-col overflow-hidden">
              <div className="aspect-[16/9] w-full bg-[#0B1B34]">
                <ArchitecturalImage
                  src={ARCHITECTURAL_IMAGES.modernDuplex}
                  alt="Illustrative architectural visual of a contemporary luxury duplex"
                  fallbackTitle="Residential & Luxury Sales"
                  illustrativeLabel="Illustrative architectural visual"
                />
              </div>
              <div className="p-7 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-semibold text-[#8C6207] tabular-nums">
                    01 · Buying &amp; Selling Agency
                  </span>
                  <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-semibold text-[#0B1B34]">
                    Residential &amp; Luxury Property Sales
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    Comprehensive buying agent and seller&apos;s agent services for residential homes, modern duplexes, and luxury properties—supporting both local buyers and Nigerians in the diaspora.
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100">
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1B34] hover:text-[#8C6207]"
                  >
                    <span>Explore residential services</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Marquee Card 2 */}
            <div className="lg:col-span-5 bg-white border border-slate-200 flex flex-col overflow-hidden">
              <div className="aspect-[4/3] w-full bg-[#0B1B34]">
                <ArchitecturalImage
                  src={ARCHITECTURAL_IMAGES.commercialTower}
                  alt="Illustrative architectural visual of a commercial office building"
                  fallbackTitle="Commercial Real Estate"
                  illustrativeLabel="Illustrative architectural visual"
                />
              </div>
              <div className="p-7 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-semibold text-[#8C6207] tabular-nums">
                    02 · Commercial &amp; Investment
                  </span>
                  <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#0B1B34]">
                    Commercial Property Buying &amp; Sales
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    Structured brokerage for commercial buildings, business premises, and real estate investment opportunities.
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100">
                  <Link
                    to="/contact?type=Commercial%20Property"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1B34] hover:text-[#8C6207]"
                  >
                    <span>Discuss commercial mandates</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="lg:col-span-5 bg-white border border-slate-200 flex flex-col overflow-hidden">
              <div className="aspect-[4/3] w-full bg-[#0B1B34]">
                <ArchitecturalImage
                  src={ARCHITECTURAL_IMAGES.landDevelopment}
                  alt="Illustrative architectural visual of surveyed land for development"
                  fallbackTitle="Land Leasing & Sales"
                  illustrativeLabel="Illustrative architectural visual"
                />
              </div>
              <div className="p-7 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-semibold text-[#8C6207] tabular-nums">
                    03 · Land &amp; Development
                  </span>
                  <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#0B1B34]">
                    Land Sales, Leasing &amp; Development
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    Site inspections, land leasing, land sales, and development advisory across Nkwelle Ezunaka, Anambra State, and wider growth corridors.
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100">
                  <Link
                    to="/properties?category=Land"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1B34] hover:text-[#8C6207]"
                  >
                    <span>View land category</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Card 4 */}
            <div className="lg:col-span-7 bg-white border border-slate-200 flex flex-col overflow-hidden">
              <div className="aspect-[16/9] w-full bg-[#0B1B34]">
                <ArchitecturalImage
                  src={ARCHITECTURAL_IMAGES.estateApartments}
                  alt="Illustrative architectural visual of a modern apartment residence"
                  fallbackTitle="Rentals & Management"
                  illustrativeLabel="Illustrative architectural visual"
                />
              </div>
              <div className="p-7 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-semibold text-[#8C6207] tabular-nums">
                    04 · Stewardship &amp; Lettings
                  </span>
                  <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-semibold text-[#0B1B34]">
                    Property Rentals &amp; Asset Management
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    Dependable property rentals, ongoing property management, and property sales management built to protect value and give distant landlords peace of mind.
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100">
                  <Link
                    to="/contact?type=Property%20Management"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1B34] hover:text-[#8C6207]"
                  >
                    <span>Speak with property management</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Property Showcase Categories */}
      <section className="py-16 sm:py-24 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-slate-200">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#8C6207]">
                Property Showcase
              </p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1B34]">
                Explore Categories by Sector
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Illustrative architectural categories handled by our office. Active listings, pricing, and title specifics are verified and shared directly upon client enquiry.
              </p>
            </div>
            <Link
              to="/properties"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#0B1B34] text-white hover:bg-[#152A4D] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Browse Property Catalogue</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredShowcase.map((scope) => (
              <PropertyCard
                key={scope.id}
                title={scope.title}
                category={scope.category}
                metaText="Category Preview"
                description={scope.description}
                highlights={scope.acquisitionFocus}
                images={scope.images}
                illustrativeNotice="Illustrative visual"
                enquiryType={scope.category}
                ctaLabel="Request Verified Options"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Deep Navy Complete Service Spectrum */}
      <section className="py-16 sm:py-24 bg-[#0B1B34] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#E5C158]">
                Verified Agency Scope
              </p>
              <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-semibold text-white leading-tight">
                Full-Spectrum Real Estate Services Under One Roof
              </h2>
              <p className="mt-4 text-base text-slate-300 leading-relaxed">
                From initial land sourcing and foreclosed asset sales to ongoing property management and diaspora buyer representation, every mandate is handled directly by our Nkwelle Ezunaka office.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#C69736] text-[#0B1B34] hover:bg-[#D4AF37] transition-colors"
                >
                  <span>About Our Agency</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold border border-white/30 text-white hover:bg-white/10 transition-colors"
                >
                  <span>Projects &amp; Videos</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 border-t border-white/15 pt-6 lg:border-t-0 lg:pt-0">
              {BUSINESS_INFO.knownServices.map((service, index) => (
                <div
                  key={service}
                  className="py-3.5 border-b border-white/15 flex items-baseline gap-3"
                >
                  <span className="text-xs font-semibold text-[#E5C158] tabular-nums w-6 shrink-0">
                    {String(index + 1).padStart(2, '0')}.
                  </span>
                  <span className="text-sm sm:text-base text-slate-100 font-medium">
                    {service}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Closing Call-to-Action */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#8C6207]">
            Direct Consultation
          </p>
          <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1B34]">
            Speak With {BUSINESS_INFO.brandMark} Today
          </h2>
          <p className="mt-4 text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Visit us at {BUSINESS_INFO.address} or call directly to discuss current buying, selling, leasing, or investment requirements.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold bg-[#0B1B34] text-white hover:bg-[#152A4D] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#E5C158]" />
              <span>Call {BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold border border-[#0B1B34] text-[#0B1B34] hover:bg-slate-50 transition-colors"
            >
              <span>Send Enquiry Form</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

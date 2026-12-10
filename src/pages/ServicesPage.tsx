import { Link } from 'react-router-dom';
import { ArrowRight, Phone, Building2 } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ArchitecturalImage } from '../components/ArchitecturalImage';
import { AGENCY_SERVICES } from '../data/services';
import { BUSINESS_INFO } from '../data/business';

export function ServicesPage() {
  const visualServices = AGENCY_SERVICES.filter((s) => Boolean(s.image));
  const advisoryServices = AGENCY_SERVICES.filter((s) => !s.image);

  return (
    <>
      <SeoHead
        title="Real Estate Services | Wealth Properties Realtors / Home & Abroad"
        description="Explore all 10 real estate services including residential, commercial, land leasing, luxury sales, rentals, management, investment, development, and foreclosed sales."
      />

      {/* Page Header */}
      <section className="bg-[#0B1B34] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#E5C158]">
            Agency Capabilities
          </p>
          <h1 className="mt-3 font-editorial text-4xl sm:text-5xl font-semibold text-white max-w-3xl">
            Comprehensive Real Estate Services
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Ten specialised real estate disciplines covering residential, commercial, land, luxury, rental, investment, development, and foreclosed property mandates.
          </p>
        </div>
      </section>

      {/* Primary Visual Service Cards (01 - 06) */}
      <section className="py-16 sm:py-24 bg-[#F9FAFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="pb-10 border-b border-slate-200 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#8C6207]">
              Core Property Transactions &amp; Stewardship
            </p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1B34]">
              Brokerage, Leasing &amp; Asset Management
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visualServices.map((service) => (
              <article
                key={service.id}
                className="bg-white border border-slate-200 flex flex-col overflow-hidden transition-shadow duration-200 hover:shadow-md"
              >
                <div className="aspect-[4/3] w-full bg-[#0B1B34]">
                  <ArchitecturalImage
                    src={service.image!}
                    alt={service.imageAlt ?? service.title}
                    fallbackTitle={service.title}
                    illustrativeLabel="Illustrative architectural visual"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-[#8C6207] tabular-nums">
                      {service.number}.
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{service.category}</span>
                  </div>
                  <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#0B1B34]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
                    {service.summary}
                  </p>
                  <ul className="mt-4 pt-4 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                    {service.scope.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="w-1 h-1 bg-[#B8860B] shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <Link
                      to={`/contact?type=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1B34] hover:text-[#8C6207]"
                    >
                      <span>Enquire About This Service</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Specialised Advisory & Representation Services (07 - 10) */}
      <section className="py-16 sm:py-24 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="pb-10 border-b border-slate-200 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#8C6207]">
              Advisory, Development &amp; Specialised Sales
            </p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1B34]">
              Strategic Representation &amp; Investment Support
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {advisoryServices.map((service) => (
              <article
                key={service.id}
                className="bg-[#F9FAFB] border border-slate-200 p-7 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-[#8C6207] tabular-nums">
                        {service.number}.
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{service.category}</span>
                    </div>
                    <Building2 className="w-5 h-5 text-[#0B1B34]/70 shrink-0" strokeWidth={1.5} />
                  </div>

                  <h3 className="mt-3 font-editorial text-2xl sm:text-3xl font-semibold text-[#0B1B34]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {service.summary}
                  </p>

                  <ul className="mt-5 pt-4 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                    {service.scope.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-[#B8860B] shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/80">
                  <Link
                    to={`/contact?type=${encodeURIComponent(service.title)}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1B34] hover:text-[#8C6207]"
                  >
                    <span>Request Consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 bg-[#0B1B34] text-white p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold">
                Need Tailored Property Assistance?
              </h3>
              <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-2xl">
                Speak directly with {BUSINESS_INFO.name} for buying, selling, leasing, or property management enquiries.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 shrink-0">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#C69736] text-[#0B1B34] hover:bg-[#D4AF37] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold border border-white/30 text-white hover:bg-white/10 transition-colors"
              >
                <span>Enquiry Form</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import { Link } from 'react-router-dom';
import { ArrowRight, Phone, MapPin, Star } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ArchitecturalImage } from '../components/ArchitecturalImage';
import { ARCHITECTURAL_IMAGES, BUSINESS_INFO } from '../data/business';

const AGENCY_PILLARS = [
  {
    number: '01',
    title: 'Buying & Selling Representation',
    body: "We act as dedicated buying agents and seller's agents—helping clients identify suitable residential, commercial, and luxury properties or market existing properties with structured sales management.",
  },
  {
    number: '02',
    title: 'Land, Commercial & Foreclosed Assets',
    body: 'Our practice handles land leasing and sales, commercial property buying and sales, and foreclosed property sales for private buyers, businesses, and institutional enquiries.',
  },
  {
    number: '03',
    title: 'Rentals & Property Management',
    body: 'We support landlords and tenants through residential and commercial property rentals as well as ongoing property management focused on asset upkeep and occupancy.',
  },
  {
    number: '04',
    title: 'Development & Investment Guidance',
    body: 'Whether based locally in Anambra State or living abroad, clients rely on our agency for property development coordination and real estate investment assistance.',
  },
];

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Us | Wealth Properties Realtors / Home & Abroad"
        description="Learn about Wealth Properties Realtors / Home & Abroad, a real estate agency in Nkwelle Ezunaka, Anambra State serving clients locally and in the diaspora."
      />

      {/* Page Header */}
      <section className="bg-[#0B1B34] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#E5C158]">
            About Our Agency
          </p>
          <h1 className="mt-3 font-editorial text-4xl sm:text-5xl font-semibold text-white max-w-3xl">
            {BUSINESS_INFO.name}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Dedicated real estate agency services rooted in Nkwelle Ezunaka, Anambra State, Nigeria—built to serve clients both at home and abroad.
          </p>
        </div>
      </section>

      {/* Split Editorial Introduction */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#8C6207]">
                  Who We Are
                </p>
                <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1B34]">
                  Trusted Guidance Across Every Stage of Property Ownership
                </h2>
                <div className="mt-5 space-y-4 text-base text-slate-600 leading-relaxed">
                  <p>
                    <strong className="font-semibold text-[#0B1B34]">{BUSINESS_INFO.name}</strong> is a real estate agency operating from No. 1 Echie Nnebo Drive, Nkwelle Ezunaka, Anambra State, Nigeria.
                  </p>
                  <p>
                    Our work connects local property owners, prospective homeowners, commercial operators, and Nigerians in the diaspora with practical real estate opportunities—covering property buying, selling, land leasing, rentals, development, and ongoing property management.
                  </p>
                  <p>
                    Every transaction or management mandate begins with direct communication, transparent site inspections, and verified property briefings tailored to what each client is seeking to acquire, lease, or sell.
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p className="text-xs font-medium text-slate-500">Verified Address</p>
                  <p className="mt-1 text-sm font-semibold text-[#0B1B34] flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#8C6207] mt-0.5 shrink-0" />
                    <span>{BUSINESS_INFO.address}</span>
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Google Rating &amp; Telephone</p>
                  <p className="mt-1 text-sm font-semibold text-[#0B1B34] flex items-center gap-2 tabular-nums">
                    <Star className="w-4 h-4 text-[#B8860B] fill-[#B8860B] shrink-0" />
                    <span>
                      {BUSINESS_INFO.rating} ({BUSINESS_INFO.reviewCount} reviews)
                    </span>
                  </p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="mt-1.5 inline-flex items-center gap-2 text-sm font-semibold text-[#8C6207] hover:underline tabular-nums"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 min-h-[340px] lg:min-h-[480px] border border-slate-200 overflow-hidden">
              <ArchitecturalImage
                src={ARCHITECTURAL_IMAGES.interiorHall}
                alt="Illustrative architectural visual of a sunlit modern residential interior"
                fallbackTitle={BUSINESS_INFO.name}
                illustrativeLabel="Illustrative architectural interior"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Four Structured Role Pillars */}
      <section className="py-16 sm:py-24 bg-[#F9FAFB] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl pb-10 border-b border-slate-200">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#8C6207]">
              How We Serve Clients
            </p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1B34]">
              Our Core Agency Role
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {AGENCY_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="bg-white border border-slate-200 p-7 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-semibold text-[#8C6207] tabular-nums">
                    {pillar.number}.
                  </span>
                  <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#0B1B34]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {pillar.body}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-6 bg-[#0B1B34] text-white p-8 sm:p-10">
            <div className="max-w-xl">
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-white">
                Planning a Property Transaction at Home or From Abroad?
              </h3>
              <p className="mt-2 text-sm sm:text-base text-slate-300">
                Contact our office directly to discuss available properties, agency representation, or property management.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/services"
                className="px-6 py-3 text-sm font-semibold border border-white/30 text-white hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                Explore Services
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#C69736] text-[#0B1B34] hover:bg-[#D4AF37] transition-colors whitespace-nowrap"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

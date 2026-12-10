import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Building2, Phone, ArrowRight, Info } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PropertyCard } from '../components/PropertyCard';
import {
  PROPERTY_CATEGORIES,
  PropertyCategory,
  VERIFIED_PROPERTIES,
  ILLUSTRATIVE_CATEGORY_PREVIEWS,
} from '../data/properties';
import { BUSINESS_INFO } from '../data/business';

type FilterOption = 'All' | PropertyCategory;

export function PropertiesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategoryParam = searchParams.get('category');

  const resolveInitialFilter = (): FilterOption => {
    if (
      initialCategoryParam &&
      PROPERTY_CATEGORIES.includes(initialCategoryParam as PropertyCategory)
    ) {
      return initialCategoryParam as PropertyCategory;
    }
    return 'All';
  };

  const [selectedCategory, setSelectedCategory] = useState<FilterOption>(resolveInitialFilter);

  useEffect(() => {
    const param = searchParams.get('category');
    if (param && PROPERTY_CATEGORIES.includes(param as PropertyCategory)) {
      setSelectedCategory(param as PropertyCategory);
    } else if (!param) {
      setSelectedCategory('All');
    }
  }, [searchParams]);

  const handleCategoryChange = (category: FilterOption) => {
    setSelectedCategory(category);
    if (category === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  const filteredVerified =
    selectedCategory === 'All'
      ? VERIFIED_PROPERTIES
      : VERIFIED_PROPERTIES.filter((item) => item.category === selectedCategory);

  const filteredScopes =
    selectedCategory === 'All'
      ? ILLUSTRATIVE_CATEGORY_PREVIEWS
      : ILLUSTRATIVE_CATEGORY_PREVIEWS.filter((item) => item.category === selectedCategory);

  return (
    <>
      <SeoHead
        title="Properties | Wealth Properties Realtors / Home & Abroad"
        description="Browse residential, commercial, land, luxury, and rental property categories at Wealth Properties Realtors / Home & Abroad in Nkwelle Ezunaka, Anambra State."
      />

      {/* Page Header */}
      <section className="bg-[#0B1B34] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#E5C158]">
            Property Catalogue
          </p>
          <h1 className="mt-3 font-editorial text-4xl sm:text-5xl font-semibold text-white max-w-3xl">
            Properties &amp; Acquisition Categories
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Filter by property sector below or contact our Nkwelle Ezunaka office directly for verified listings, pricing, land measurements, and current availability.
          </p>
        </div>
      </section>

      {/* Interactive Category Filter Bar */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div
            role="tablist"
            aria-label="Property category filters"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'All'}
              onClick={() => handleCategoryChange('All')}
              className={`px-4 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8860B] ${
                selectedCategory === 'All'
                  ? 'bg-[#0B1B34] text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-[#0B1B34]'
              }`}
            >
              All Categories
            </button>
            {PROPERTY_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                onClick={() => handleCategoryChange(category)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8860B] ${
                  selectedCategory === category
                    ? 'bg-[#0B1B34] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-[#0B1B34]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Listings Section / Empty State */}
      <section className="py-14 sm:py-20 bg-[#F9FAFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredVerified.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredVerified.map((listing) => (
                <PropertyCard
                  key={listing.id}
                  title={listing.title}
                  category={listing.category}
                  metaText={listing.locationLabel}
                  description={listing.summary}
                  highlights={listing.highlights}
                  images={listing.images}
                  enquiryType={listing.category}
                  ctaLabel="Request Inspection"
                />
              ))}
            </div>
          ) : (
            <div className="bg-white border border-slate-200 p-8 sm:p-12 lg:p-14">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#8C6207]">
                    <Building2 className="w-4 h-4" />
                    <span>
                      {selectedCategory === 'All'
                        ? 'Current Verified Inventory'
                        : `${selectedCategory} Availability`}
                    </span>
                  </div>
                  <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1B34]">
                    Contact Our Office for Currently Available{' '}
                    {selectedCategory === 'All' ? 'Properties' : selectedCategory}
                  </h2>
                  <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-2xl">
                    No unverified public listings, speculative prices, or placeholder property addresses are published on this catalogue. To protect client accuracy, {BUSINESS_INFO.name} shares verified property availability, site dimensions, pricing, and title documentation directly upon request.
                  </p>
                </div>

                <div className="lg:col-span-4 flex flex-col gap-3">
                  <Link
                    to={
                      selectedCategory === 'All'
                        ? '/contact'
                        : `/contact?type=${encodeURIComponent(selectedCategory)}`
                    }
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#0B1B34] text-white hover:bg-[#152A4D] transition-colors whitespace-nowrap"
                  >
                    <span>Request Available Properties</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold border border-[#0B1B34] text-[#0B1B34] hover:bg-slate-50 transition-colors tabular-nums whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 text-[#8C6207]" />
                    <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Illustrative Property Category Gallery (Using Reusable PropertyCard Component) */}
      <section className="py-14 sm:py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-slate-200">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#8C6207]">
                Illustrative Architectural Scope
              </p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1B34]">
                Property Types Handled by Our Agency
              </h2>
            </div>
            <p className="flex items-center gap-2 text-xs text-slate-500">
              <Info className="w-4 h-4 text-[#8C6207] shrink-0" />
              <span>Images shown are illustrative architectural visuals, not active property listings.</span>
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredScopes.map((scope) => (
              <PropertyCard
                key={scope.id}
                title={scope.title}
                category={scope.category}
                metaText="Illustrative Category"
                description={scope.description}
                highlights={scope.acquisitionFocus}
                images={scope.images}
                illustrativeNotice="Illustrative architectural visual"
                enquiryType={scope.category}
                ctaLabel={`Enquire on ${scope.category}`}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

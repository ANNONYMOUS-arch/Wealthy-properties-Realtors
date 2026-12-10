import { Link } from 'react-router-dom';
import { MapPin, Phone, Star } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

export function Footer() {
  return (
    <footer className="bg-[#0B1B34] text-white border-t border-[#152A4D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <p className="font-editorial text-2xl font-semibold tracking-wide text-white">
              {BUSINESS_INFO.name}
            </p>
            <p className="text-sm leading-relaxed text-slate-300 max-w-md">
              Real estate agency serving buyers, sellers, landlords, tenants, and investors at home in Anambra State, Nigeria and abroad.
            </p>
            <div className="flex items-center gap-2 text-sm text-[#E5C158]">
              <Star className="w-4 h-4 fill-[#E5C158] text-[#E5C158] shrink-0" />
              <span className="tabular-nums font-medium">
                {BUSINESS_INFO.rating} Google Rating ({BUSINESS_INFO.reviewCount} reviews)
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-widest text-[#E5C158]">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/properties" className="hover:text-white transition-colors">
                  Properties
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-white transition-colors">
                  Projects &amp; Videos
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Verified Contact Information */}
          <div className="md:col-span-4 space-y-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-widest text-[#E5C158]">
              Office &amp; Direct Line
            </h2>
            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#E5C158] mt-0.5 shrink-0" />
                <span>{BUSINESS_INFO.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#E5C158] shrink-0" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="tabular-nums font-medium text-white hover:text-[#E5C158] transition-colors"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
              <div className="pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wide bg-[#C69736] text-[#0B1B34] hover:bg-[#D4AF37] transition-colors whitespace-nowrap"
                >
                  Send an Enquiry
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>
            Illustrative property photographs are displayed for architectural visual reference only.
          </p>
        </div>
      </div>
    </footer>
  );
}

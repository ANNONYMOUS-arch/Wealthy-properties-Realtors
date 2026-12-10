import { FormEvent, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Phone,
  MapPin,
  Star,
  CheckCircle2,
  Copy,
  Check,
  MessageSquare,
  ExternalLink,
  Info,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { AgencyMap } from '../components/AgencyMap';
import { BUSINESS_INFO } from '../data/business';

const ENQUIRY_TYPES = [
  'General Enquiry',
  'Residential Property Sales',
  'Commercial Property Sales',
  'Land Sales and Leasing',
  'Luxury Property Services',
  'Property Rentals',
  'Property Management',
  'Real Estate Investment Assistance',
  'Property Development',
  'Buying and Selling Agency Services',
  'Foreclosed Property Sales',
  'Property Walkthrough Request',
];

interface SubmittedEnquiry {
  enquiryType: string;
  name: string;
  phone: string;
  message: string;
  preparedAt: string;
}

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialType = searchParams.get('type') ?? '';

  const matchEnquiryType = (param: string): string => {
    if (!param) return ENQUIRY_TYPES[0];
    const normalized = param.toLowerCase();
    const matched = ENQUIRY_TYPES.find((item) =>
      item.toLowerCase().includes(normalized)
    );
    return matched ?? ENQUIRY_TYPES[0];
  };

  const [enquiryType, setEnquiryType] = useState<string>(() =>
    matchEnquiryType(initialType)
  );
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<SubmittedEnquiry | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const param = searchParams.get('type');
    if (param) {
      setEnquiryType(matchEnquiryType(param));
    }
  }, [searchParams]);

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};
    if (name.trim().length < 2) {
      errors.name = 'Please enter your full name.';
    }
    const digitsOnly = phone.replace(/[^\d+]/g, '');
    if (digitsOnly.length < 7) {
      errors.phone = 'Please enter a valid telephone number so our office can reach you.';
    }
    if (message.trim().length < 10) {
      errors.message = 'Please include brief details about the property or service you need.';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!validateForm()) return;

    setSubmitted({
      enquiryType,
      name: name.trim(),
      phone: phone.trim(),
      message: message.trim(),
      preparedAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });
    setCopied(false);
  };

  const buildSummaryText = (entry: SubmittedEnquiry) =>
    [
      `Enquiry for ${BUSINESS_INFO.name}`,
      `Topic: ${entry.enquiryType}`,
      `Name: ${entry.name}`,
      `Phone: ${entry.phone}`,
      `Message: ${entry.message}`,
    ].join('\n');

  const handleCopySummary = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(buildSummaryText(submitted));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const smsHref = submitted
    ? `sms:+2347056056247?body=${encodeURIComponent(buildSummaryText(submitted))}`
    : '';

  return (
    <>
      <SeoHead
        title="Contact Us | Wealth Properties Realtors / Home & Abroad"
        description="Contact Wealth Properties Realtors / Home & Abroad at No. 1 Echie Nnebo Drive, Nkwelle Ezunaka, Anambra State or call 0705 605 6247."
      />

      {/* Page Header */}
      <section className="bg-[#0B1B34] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#E5C158]">
            Get in Touch
          </p>
          <h1 className="mt-3 font-editorial text-4xl sm:text-5xl font-semibold text-white max-w-3xl">
            Contact Our Real Estate Office
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Reach {BUSINESS_INFO.name} directly by telephone, visit our office in Nkwelle Ezunaka, or prepare your property enquiry brief below.
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-16 sm:py-20 bg-[#F9FAFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Verified Business Details & Click-to-Call */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-slate-200 p-7 sm:p-8 space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#8C6207]">
                    Verified Office Information
                  </p>
                  <h2 className="mt-2 font-editorial text-2xl sm:text-3xl font-semibold text-[#0B1B34]">
                    {BUSINESS_INFO.name}
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">{BUSINESS_INFO.category}</p>
                </div>

                <div className="space-y-5 pt-4 border-t border-slate-100">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-[#8C6207] mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Office Address
                      </p>
                      <p className="mt-1 text-sm sm:text-base text-[#0B1B34] font-medium leading-relaxed">
                        {BUSINESS_INFO.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="w-5 h-5 text-[#8C6207] mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Telephone
                      </p>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="mt-1 block text-lg font-semibold text-[#0B1B34] hover:text-[#8C6207] tabular-nums"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Star className="w-5 h-5 text-[#B8860B] fill-[#B8860B] mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Google Profile Rating
                      </p>
                      <p className="mt-1 text-sm text-[#0B1B34] font-medium tabular-nums">
                        {BUSINESS_INFO.rating} ({BUSINESS_INFO.reviewCount} reviews)
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-[#0B1B34] text-white hover:bg-[#152A4D] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#E5C158]" />
                    <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={BUSINESS_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold border border-slate-300 text-[#0B1B34] hover:bg-slate-50 transition-colors"
                  >
                    <span>Directions</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="bg-[#0B1B34] text-white p-6 text-sm leading-relaxed">
                <p className="font-semibold text-[#E5C158]">
                  Direct Communication Policy
                </p>
                <p className="mt-2 text-slate-300">
                  This website does not store personal form submissions in a background database. Completing the enquiry form prepares a structured brief that you can send straight to our verified office phone line via SMS or reference during your call.
                </p>
              </div>
            </div>

            {/* Right Column: Contact Enquiry Form */}
            <div className="lg:col-span-7 bg-white border border-slate-200 p-7 sm:p-9">
              <div className="pb-6 border-b border-slate-200">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#8C6207]">
                  Prepare Property Enquiry
                </p>
                <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#0B1B34]">
                  Direct Enquiry Brief
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Select your enquiry type, enter your contact phone number, and outline what you are looking for.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="enquiry-type"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#0B1B34] mb-2"
                  >
                    Enquiry Type
                  </label>
                  <select
                    id="enquiry-type"
                    value={enquiryType}
                    onChange={(e) => setEnquiryType(e.target.value)}
                    className="w-full px-4 py-3 text-sm bg-white border border-slate-300 text-[#1E242B] focus:outline-none focus:border-[#0B1B34]"
                  >
                    {ENQUIRY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#0B1B34] mb-2"
                    >
                      Your Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (formErrors.name) {
                          setFormErrors((prev) => ({ ...prev, name: '' }));
                        }
                      }}
                      placeholder="Enter your name"
                      className="w-full px-4 py-3 text-sm bg-white border border-slate-300 text-[#1E242B] placeholder:text-slate-400 focus:outline-none focus:border-[#0B1B34]"
                    />
                    {formErrors.name && (
                      <p role="alert" className="mt-1.5 text-xs text-red-700">
                        {formErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#0B1B34] mb-2"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (formErrors.phone) {
                          setFormErrors((prev) => ({ ...prev, phone: '' }));
                        }
                      }}
                      placeholder="e.g. 0705 605 6247"
                      className="w-full px-4 py-3 text-sm bg-white border border-slate-300 text-[#1E242B] placeholder:text-slate-400 focus:outline-none focus:border-[#0B1B34] tabular-nums"
                    />
                    {formErrors.phone && (
                      <p role="alert" className="mt-1.5 text-xs text-red-700">
                        {formErrors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#0B1B34] mb-2"
                  >
                    Message &amp; Property Requirements
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (formErrors.message) {
                        setFormErrors((prev) => ({ ...prev, message: '' }));
                      }
                    }}
                    placeholder="Describe whether you are buying, selling, leasing, or requesting property management..."
                    className="w-full px-4 py-3 text-sm bg-white border border-slate-300 text-[#1E242B] placeholder:text-slate-400 focus:outline-none focus:border-[#0B1B34]"
                  />
                  {formErrors.message && (
                    <p role="alert" className="mt-1.5 text-xs text-red-700">
                      {formErrors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="px-7 py-3.5 text-sm font-semibold bg-[#0B1B34] text-white hover:bg-[#152A4D] transition-colors whitespace-nowrap"
                  >
                    Prepare Direct Enquiry
                  </button>
                  <span className="text-xs text-slate-500 flex items-center gap-1.5">
                    <Info className="w-4 h-4 text-[#8C6207] shrink-0" />
                    <span>No data is stored on external servers.</span>
                  </span>
                </div>
              </form>

              {/* Submission Feedback & Direct Send Actions */}
              {submitted && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-8 bg-[#F9FAFB] border border-[#C69736] p-6 space-y-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 mt-0.5 shrink-0" />
                    <div>
                      <h3 className="font-editorial text-2xl font-semibold text-[#0B1B34]">
                        Enquiry Brief Prepared ({submitted.preparedAt})
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">
                        Because this site operates without a remote database, please send your prepared enquiry directly to our verified office line via SMS or call us now so an advisor can assist you immediately.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white border border-slate-200 p-4 text-xs sm:text-sm text-[#1E242B] space-y-1.5">
                    <p>
                      <strong className="text-[#0B1B34]">Enquiry Type:</strong>{' '}
                      {submitted.enquiryType}
                    </p>
                    <p>
                      <strong className="text-[#0B1B34]">Name:</strong> {submitted.name}
                    </p>
                    <p className="tabular-nums">
                      <strong className="text-[#0B1B34]">Phone:</strong> {submitted.phone}
                    </p>
                    <p>
                      <strong className="text-[#0B1B34]">Message:</strong>{' '}
                      {submitted.message}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={smsHref}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#0B1B34] text-white hover:bg-[#152A4D] transition-colors"
                    >
                      <MessageSquare className="w-4 h-4 text-[#E5C158]" />
                      <span>Send via SMS to {BUSINESS_INFO.phoneDisplay}</span>
                    </a>

                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#C69736] text-[#0B1B34] hover:bg-[#D4AF37] transition-colors tabular-nums"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold border border-slate-300 bg-white text-[#0B1B34] hover:bg-slate-50 transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-700" />
                          <span>Copied Summary</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copy Enquiry Text</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Google Map Section */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#8C6207]">
                Office Location
              </p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1B34]">
                Find Us in Nkwelle Ezunaka, Anambra State
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600">
                {BUSINESS_INFO.address}
              </p>
            </div>
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1B34] hover:text-[#8C6207] whitespace-nowrap shrink-0"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <AgencyMap />
        </div>
      </section>
    </>
  );
}

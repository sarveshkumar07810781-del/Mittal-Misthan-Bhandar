import { FormEvent, useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, MessageCircle, Star } from 'lucide-react';
import {
  buildWhatsAppUrl,
  CUSTOMER_REVIEWS,
  SHOP_CONTACT,
} from '../data/menuData';

const ORDER_TYPES = [
  'Pure Desi Ghee Mithai',
  'Crispy Namkeen & Snacks',
  'Family Restaurant & Thali',
  'Festive & Wedding Gift Boxes',
  'Bulk & Wedding Orders (Shaadi Bhaji Boxes)',
];

interface ReviewsAndInquirySectionProps {
  preselectedOrderType: string;
}

interface SubmittedInquiry {
  refId: string;
  name: string;
  phone: string;
  orderType: string;
  itemsSummary: string;
  eventDate: string;
  notes: string;
}

export function ReviewsAndInquirySection({
  preselectedOrderType,
}: ReviewsAndInquirySectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [orderType, setOrderType] = useState(preselectedOrderType || ORDER_TYPES[0]);
  const [itemsSummary, setItemsSummary] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [submitted, setSubmitted] = useState<SubmittedInquiry | null>(null);

  useEffect(() => {
    if (preselectedOrderType) {
      setOrderType(preselectedOrderType);
      setSubmitted(null);
    }
  }, [preselectedOrderType]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const cleanName = name.trim();
    const digitsOnly = phone.replace(/\D/g, '');
    const cleanItems = itemsSummary.trim();

    if (cleanName.length < 2) {
      setErrorMessage('Please enter your full name (at least 2 characters).');
      return;
    }

    if (digitsOnly.length < 10 || digitsOnly.length > 12) {
      setErrorMessage('Please enter a valid 10-digit mobile or WhatsApp number.');
      return;
    }

    if (cleanItems.length < 3) {
      setErrorMessage('Please specify the sweets, thali, or box quantity you need.');
      return;
    }

    const refId = `MMB-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmitted({
      refId,
      name: cleanName,
      phone: digitsOnly,
      orderType,
      itemsSummary: cleanItems,
      eventDate,
      notes: notes.trim(),
    });
  };

  const buildSubmittedWhatsAppLink = (data: SubmittedInquiry) => {
    const lines = [
      `Namaste Mittal Misthan Bhandar!`,
      `Inquiry Ref: ${data.refId}`,
      `Name: ${data.name}`,
      `Mobile: ${data.phone}`,
      `Category: ${data.orderType}`,
      `Items / Quantity: ${data.itemsSummary}`,
      data.eventDate ? `Required Date: ${data.eventDate}` : '',
      data.notes ? `Notes: ${data.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    return buildWhatsAppUrl(lines);
  };

  return (
    <section id="reviews" className="py-16 lg:py-20 bg-[#fcf8f1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Customer Reviews Highlight (4.0 ★ Google Rating) */}
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-[#d96b18]">
              Trusted by Neighbourhood Families
            </p>
            <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-bold text-[#430a15] tracking-tight text-balance">
              4.0 ★ Rated on Google
            </h2>

            {/* Rating Summary Block */}
            <div className="mt-6 p-6 bg-[#f4ead8] rounded-xl border border-[#c59638]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <span className="font-display text-5xl font-bold text-[#430a15] tabular-nums">
                  {SHOP_CONTACT.googleRating}
                </span>
                <div>
                  <div className="flex items-center gap-1" aria-label="4.0 out of 5 stars">
                    {[1, 2, 3, 4, 5].map((starIdx) => (
                      <Star
                        key={starIdx}
                        className={`w-4 h-4 ${
                          starIdx <= 4
                            ? 'text-[#d96b18] fill-[#d96b18]'
                            : 'text-[#c59638]/50'
                        }`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#430a15] tabular-nums">
                    {SHOP_CONTACT.reviewCount} Happy Customers on Google
                  </p>
                </div>
              </div>

              <div className="text-xs text-[#5e484c] sm:text-right space-y-1">
                <p>Pure Desi Ghee Preparation</p>
                <p>Fresh Snacks &amp; Family Thali</p>
              </div>
            </div>

            {/* Individual Customer Testimonials */}
            <div className="mt-6 space-y-4">
              {CUSTOMER_REVIEWS.map((review) => (
                <article
                  key={review.id}
                  className="p-5 bg-white rounded-xl border border-[#c59638]/30"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-bold text-[#241316]">{review.author}</h3>
                      <p className="text-xs text-[#5e484c] mt-0.5">{review.context}</p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0" aria-label={`${review.rating} out of 5 stars`}>
                      {[1, 2, 3, 4, 5].map((idx) => (
                        <Star
                          key={idx}
                          className={`w-3.5 h-3.5 ${
                            idx <= review.rating
                              ? 'text-[#d96b18] fill-[#d96b18]'
                              : 'text-[#c59638]/40'
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                      <span className="ml-1 text-xs font-semibold text-[#430a15] tabular-nums">
                        {review.rating}.0
                      </span>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-[#241316]/90 leading-relaxed">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Right Column: Quick Order / Bulk Inquiry Form */}
          <div id="quick-order" className="lg:col-span-6 scroll-mt-24">
            <div className="bg-white rounded-xl border border-[#c59638]/45 p-6 sm:p-8">
              <p className="text-sm font-semibold text-[#d96b18]">
                Same-Day Counter Pickup &amp; Event Quotes
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#430a15] tracking-tight">
                Quick Order &amp; Bulk Inquiry Form
              </h2>
              <p className="mt-2 text-sm text-[#5e484c]">
                Share your requirements below for instant order preparation or Shaadi Bhaji bulk pricing.
              </p>

              {submitted ? (
                <div className="mt-6 p-6 bg-[#f4ead8] rounded-lg border border-[#c59638]/50">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-[#5e111f] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#430a15]">
                        Inquiry Ready — {submitted.refId}
                      </h3>
                      <p className="mt-1 text-sm text-[#241316]">
                        Thank you, <span className="font-semibold">{submitted.name}</span>. Your{' '}
                        <span className="font-semibold">{submitted.orderType}</span> request has been prepared.
                      </p>
                    </div>
                  </div>

                  <dl className="mt-4 pt-4 border-t border-[#c59638]/30 space-y-2 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#5e484c]">Phone</dt>
                      <dd className="font-semibold text-[#241316] tabular-nums">{submitted.phone}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#5e484c]">Order Details</dt>
                      <dd className="font-semibold text-[#241316] text-right">{submitted.itemsSummary}</dd>
                    </div>
                    {submitted.eventDate && (
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#5e484c]">Date Needed</dt>
                        <dd className="font-semibold text-[#241316] tabular-nums">{submitted.eventDate}</dd>
                      </div>
                    )}
                  </dl>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={buildSubmittedWhatsAppLink(submitted)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#d96b18] hover:bg-[#c0580d] rounded-md transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Confirm on WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(null);
                        setItemsSummary('');
                        setNotes('');
                      }}
                      className="px-4 py-3 text-sm font-semibold text-[#5e111f] hover:underline cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  {errorMessage && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 p-3.5 rounded-md bg-[#5e111f]/10 border border-[#5e111f]/30 text-sm text-[#430a15]"
                    >
                      <AlertCircle className="w-4 h-4 text-[#5e111f] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="inquiry-name" className="block text-xs font-semibold text-[#430a15] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., Ramesh Gupta"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#fcf8f1] border border-[#c59638]/40 rounded-md text-[#241316] placeholder:text-[#5e484c]/60 focus:outline-2 focus:outline-[#d96b18]"
                      />
                    </div>

                    <div>
                      <label htmlFor="inquiry-phone" className="block text-xs font-semibold text-[#430a15] mb-1.5">
                        Mobile / WhatsApp Number *
                      </label>
                      <input
                        id="inquiry-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="10-digit mobile number"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#fcf8f1] border border-[#c59638]/40 rounded-md text-[#241316] placeholder:text-[#5e484c]/60 tabular-nums focus:outline-2 focus:outline-[#d96b18]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="inquiry-type" className="block text-xs font-semibold text-[#430a15] mb-1.5">
                      Order Category
                    </label>
                    <select
                      id="inquiry-type"
                      value={orderType}
                      onChange={(e) => setOrderType(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#fcf8f1] border border-[#c59638]/40 rounded-md text-[#241316] focus:outline-2 focus:outline-[#d96b18]"
                    >
                      {ORDER_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2">
                      <label htmlFor="inquiry-items" className="block text-xs font-semibold text-[#430a15] mb-1.5">
                        Items &amp; Quantity *
                      </label>
                      <input
                        id="inquiry-items"
                        type="text"
                        required
                        value={itemsSummary}
                        onChange={(e) => setItemsSummary(e.target.value)}
                        placeholder="e.g., 2kg Kaju Katli, 50 Shaadi Bhaji boxes"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#fcf8f1] border border-[#c59638]/40 rounded-md text-[#241316] placeholder:text-[#5e484c]/60 focus:outline-2 focus:outline-[#d96b18]"
                      />
                    </div>

                    <div>
                      <label htmlFor="inquiry-date" className="block text-xs font-semibold text-[#430a15] mb-1.5">
                        Needed Date
                      </label>
                      <input
                        id="inquiry-date"
                        type="date"
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#fcf8f1] border border-[#c59638]/40 rounded-md text-[#241316] tabular-nums focus:outline-2 focus:outline-[#d96b18]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="inquiry-notes" className="block text-xs font-semibold text-[#430a15] mb-1.5">
                      Custom Packaging or Taste Notes (Optional)
                    </label>
                    <textarea
                      id="inquiry-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Box weight preference, family dining table booking, or pickup time..."
                      className="w-full px-3.5 py-2.5 text-sm bg-[#fcf8f1] border border-[#c59638]/40 rounded-md text-[#241316] placeholder:text-[#5e484c]/60 focus:outline-2 focus:outline-[#d96b18]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 text-sm sm:text-base font-semibold text-white bg-[#5e111f] hover:bg-[#430a15] rounded-md transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d96b18]"
                  >
                    Submit Quick Order / Bulk Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

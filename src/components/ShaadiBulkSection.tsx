import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/menuData';
import { ResilientImage } from './ResilientImage';

interface ShaadiBulkSectionProps {
  onSelectBulkInquiry: () => void;
}

const SHAADI_HIGHLIGHTS = [
  'Custom Shaadi Bhaji Boxes (500g, 1kg, and 2kg heritage gold-foil trays)',
  'Freshly cooked same-day batches for Tilak, Sangeet, Baraat & Reception',
  'Dry Fruit Barfi, Kaju Katli, Besan Laddu, Balushahi & Namkeen assortments',
  'Festive Diwali, Holi, Rakhi corporate hampers & temple prasad bulk packs',
];

export function ShaadiBulkSection({ onSelectBulkInquiry }: ShaadiBulkSectionProps) {
  const shaadiWhatsAppUrl = buildWhatsAppUrl(
    'Namaste Mittal Misthan Bhandar! I would like a quote for Bulk / Wedding Shaadi Bhaji Boxes.'
  );

  return (
    <section
      id="shaadi-orders"
      className="py-16 lg:py-20 bg-[#430a15] text-[#fcf8f1] border-y border-[#c59638]/35"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Visual Showcase */}
          <div className="lg:col-span-5">
            <div className="relative h-72 sm:h-96 lg:h-full lg:min-h-[420px] rounded-xl overflow-hidden border border-[#c59638]/50 bg-[#5e111f]">
              <ResilientImage
                src="/src/assets/images/category_festive_gift_boxes_1797526724328.jpg"
                alt="Custom maroon and gold Shaadi Bhaji wedding sweet boxes from Mittal Misthan Bhandar"
                fallbackTitle="Shaadi Bhaji Boxes"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#241316]/90 via-[#241316]/45 to-transparent p-5">
                <p className="text-xs sm:text-sm font-medium text-[#e5c479]">
                  Custom Gold-Embossed Wedding Boxes · 25 to 2,000+ Boxes Prepared to Schedule
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Copy & Bulk Inquiry Triggers */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-semibold text-[#e5c479]">
              Weddings, Festivals &amp; Celebrations
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#fcf8f1] tracking-tight text-balance">
              Bulk &amp; Wedding Orders (Shaadi Bhaji Boxes)
            </h2>
            <p className="mt-4 text-base text-[#f4ead8]/90 leading-relaxed max-w-2xl">
              Celebrate auspicious occasions with traditional Shaadi Bhaji boxes crafted in pure desi ghee. Every bulk order is scheduled around your ceremony date so each box reaches your guests fragrant, sealed, and fresh.
            </p>

            <ul className="mt-6 space-y-3">
              {SHAADI_HIGHLIGHTS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm sm:text-base text-[#f4ead8]">
                  <CheckCircle2
                    className="w-5 h-5 text-[#e5c479] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-6 border-t border-[#c59638]/25 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onSelectBulkInquiry}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#241316] bg-[#e5c479] hover:bg-[#f2d68d] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fcf8f1]"
              >
                <span>Request Shaadi Bhaji Quote</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <a
                href={shaadiWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#fcf8f1] border border-[#e5c479]/50 hover:bg-[#5e111f] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e5c479]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Discuss Bulk Rates on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

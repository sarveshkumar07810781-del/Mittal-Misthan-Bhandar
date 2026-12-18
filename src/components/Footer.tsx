import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, SHOP_CONTACT } from '../data/menuData';
import { LotusKalashEmblem } from './LotusKalashEmblem';

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    'Namaste Mittal Misthan Bhandar! I would like to inquire about today’s menu and timings.'
  );

  return (
    <footer
      id="visit-us"
      className="bg-[#430a15] text-[#f4ead8] border-t border-[#c59638]/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#c59638]/25">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <LotusKalashEmblem className="w-10 h-10 shrink-0" />
              <span className="font-display text-lg sm:text-xl font-bold tracking-wide text-[#e5c479]">
                {SHOP_CONTACT.brandName}
              </span>
            </div>
            <p className="mt-4 text-sm text-[#f4ead8]/85 leading-relaxed max-w-sm">
              Pure Desi Ghee Mithai, Crispy Halwai Namkeen, Family Vegetarian Restaurant, and Bespoke Shaadi Bhaji Gift Boxes crafted fresh daily.
            </p>

            {/* Direct Call & WhatsApp Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={SHOP_CONTACT.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#fcf8f1] bg-[#5e111f] hover:bg-[#741829] border border-[#c59638]/45 rounded-md transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#e5c479] shrink-0" aria-hidden="true" />
                <span>Call {SHOP_CONTACT.phoneDisplay}</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#241316] bg-[#e5c479] hover:bg-[#f2d68d] rounded-md transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp Order</span>
              </a>
            </div>
          </div>

          {/* Shop Timings & Address */}
          <div className="md:col-span-4 space-y-5">
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#e5c479] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-bold text-[#fcf8f1]">Shop &amp; Dining Timings</h3>
                <p className="mt-1 text-sm font-semibold text-[#e5c479] tabular-nums">
                  {SHOP_CONTACT.timings}
                </p>
                <p className="text-xs text-[#f4ead8]/80 mt-0.5">{SHOP_CONTACT.daysOpen}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#e5c479] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-bold text-[#fcf8f1]">Visit Our Sweet Shop &amp; Restaurant</h3>
                <address className="mt-1 not-italic text-sm text-[#f4ead8]/85 leading-relaxed">
                  {SHOP_CONTACT.address}
                </address>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-bold text-[#fcf8f1]">Explore</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-[#f4ead8]/85">
              <li>
                <a href="#specialties" className="hover:text-[#e5c479] transition-colors">
                  Our Specialties &amp; Menu
                </a>
              </li>
              <li>
                <a href="#shaadi-orders" className="hover:text-[#e5c479] transition-colors">
                  Shaadi Bhaji &amp; Bulk Orders
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#e5c479] transition-colors">
                  Google Reviews (4.0 ★)
                </a>
              </li>
              <li>
                <a href="#quick-order" className="hover:text-[#e5c479] transition-colors">
                  Quick Order &amp; Inquiry Form
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#f4ead8]/70">
          <p>© {new Date().getFullYear()} Mittal Misthan Bhandar. All rights reserved.</p>
          <p>Freshly Prepared Daily · Pure Vegetarian Kitchen</p>
        </div>
      </div>
    </footer>
  );
}

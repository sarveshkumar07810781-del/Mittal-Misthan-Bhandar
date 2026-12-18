import { ArrowDownRight, MessageCircle, Star } from 'lucide-react';
import { buildWhatsAppUrl, HERO_IMAGE, SHOP_CONTACT } from '../data/menuData';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  const whatsappOrderHref = buildWhatsAppUrl(
    'Namaste Mittal Misthan Bhandar! I want to order fresh Pure Desi Ghee Sweets.'
  );

  return (
    <section
      id="top"
      className="relative bg-[#fcf8f1] border-b border-[#c59638]/30 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Verified Rating + Headline + CTAs */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* Verified Google Rating Highlight (unboxed editorial trust line) */}
            <div className="inline-flex items-center gap-2 pb-3 mb-5 border-b border-[#c59638]/40 self-start">
              <Star
                className="w-4 h-4 text-[#d96b18] fill-[#d96b18] shrink-0"
                aria-hidden="true"
              />
              <span className="text-sm font-semibold text-[#5e111f] tabular-nums">
                {SHOP_CONTACT.googleRating} ★ Rated on Google ({SHOP_CONTACT.reviewCount} Happy Customers)
              </span>
            </div>

            <h1
              className="font-display font-bold text-[#430a15] tracking-tight leading-[1.12] text-balance"
              style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.5rem)' }}
            >
              Pure Desi Ghee Sweets, Namkeen &amp; Authentic Indian Flavors
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#5e484c] leading-relaxed max-w-xl">
              Freshly Prepared Daily with Traditional Recipes &amp; Pure Ingredients
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={whatsappOrderHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#d96b18] hover:bg-[#c0580d] rounded-md shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e111f]"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Order Sweets on WhatsApp</span>
              </a>

              <a
                href="#specialties"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#5e111f] bg-[#f4ead8]/60 hover:bg-[#f4ead8] border border-[#5e111f]/25 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e111f]"
              >
                <span>Explore Menu</span>
                <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Full-height Hero Editorial Photography */}
          <div className="lg:col-span-6">
            <div className="relative h-72 sm:h-96 lg:h-full lg:min-h-[420px] rounded-xl overflow-hidden border border-[#c59638]/40 bg-[#f4ead8]">
              <ResilientImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                fallbackTitle="Pure Desi Ghee Mithai"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#241316]/85 via-[#241316]/45 to-transparent px-5 py-4"
                aria-hidden="true"
              >
                <p className="text-xs sm:text-sm font-medium text-[#f4ead8]">
                  Morning Halwai Batch · Kaju Katli, Motichoor Laddu, Gulab Jamun &amp; Kesar Rasmalai
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Shop Highlights Row */}
        <div className="mt-10 pt-8 border-t border-[#c59638]/30 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs font-medium text-[#5e484c]">Counter Timings</p>
            <p className="mt-1 font-display text-lg font-bold text-[#430a15] tabular-nums">
              {SHOP_CONTACT.timings}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#5e484c]">Preparation Standard</p>
            <p className="mt-1 font-display text-lg font-bold text-[#430a15]">
              100% Pure Desi Ghee
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#5e484c]">Menu Price Range</p>
            <p className="mt-1 font-display text-lg font-bold text-[#430a15] tabular-nums">
              ₹25 – ₹600
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#5e484c]">Google Guest Rating</p>
            <p className="mt-1 font-display text-lg font-bold text-[#430a15] tabular-nums">
              4.0 ★ (166+ Reviews)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

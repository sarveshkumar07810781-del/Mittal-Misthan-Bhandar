import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import {
  SPECIALTY_CATEGORIES,
  SpecialtyCategory,
} from '../data/menuData';
import { ResilientImage } from './ResilientImage';

type CategoryFilter = 'all' | SpecialtyCategory['id'];

interface SpecialtiesMenuSectionProps {
  onOrderCategory: (category: SpecialtyCategory) => void;
}

const FILTER_TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All Specialties' },
  { id: 'mithai', label: 'Pure Desi Ghee Mithai' },
  { id: 'namkeen', label: 'Crispy Namkeen & Snacks' },
  { id: 'restaurant', label: 'Family Restaurant & Thali' },
  { id: 'gift-boxes', label: 'Festive & Wedding Gift Boxes' },
];

export function SpecialtiesMenuSection({ onOrderCategory }: SpecialtiesMenuSectionProps) {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');

  const visibleCategories =
    activeFilter === 'all'
      ? SPECIALTY_CATEGORIES
      : SPECIALTY_CATEGORIES.filter((cat) => cat.id === activeFilter);

  return (
    <section id="specialties" className="py-16 lg:py-20 bg-[#fcf8f1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#c59638]/30">
          <div>
            <p className="text-sm font-semibold text-[#d96b18]">
              Fresh Counter &amp; Family Kitchen
            </p>
            <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-bold text-[#430a15] tracking-tight text-balance">
              Our Specialties &amp; Menu
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#5e484c] max-w-md">
            Handcrafted daily from morning sweets to hot evening snacks and wholesome family thalis (₹25–₹600).
          </p>
        </div>

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Menu Categories"
          className="mt-6 flex items-center gap-2 overflow-x-auto pb-2"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 py-2.5 text-sm font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e111f] ${
                  isActive
                    ? 'bg-[#5e111f] text-[#fcf8f1]'
                    : 'bg-[#f4ead8] text-[#430a15] hover:bg-[#ead9be]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* 4 Rich Specialty Cards Grid */}
        <div
          className={`mt-8 grid gap-8 ${
            visibleCategories.length === 1
              ? 'grid-cols-1 max-w-3xl mx-auto'
              : 'grid-cols-1 md:grid-cols-2'
          }`}
        >
          {visibleCategories.map((category) => (
            <article
              key={category.id}
              className="flex flex-col bg-white rounded-xl border border-[#c59638]/35 overflow-hidden transition-transform duration-150 hover:-translate-y-0.5"
            >
              {/* Uniform 4:3 Editorial Photograph */}
              <div className="relative aspect-[4/3] w-full bg-[#f4ead8] overflow-hidden">
                <ResilientImage
                  src={category.image}
                  alt={category.imageAlt}
                  fallbackTitle={category.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#241316]/75 to-transparent" />
                <div className="absolute bottom-3.5 left-5 right-5 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#fcf8f1]">
                    {category.title}
                  </h3>
                  <span className="text-sm font-semibold text-[#e5c479] tabular-nums whitespace-nowrap shrink-0">
                    {category.priceRange}
                  </span>
                </div>
              </div>

              {/* Card Body: Clean Unboxed Itemized Menu List */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-sm text-[#5e484c] leading-relaxed">
                    {category.subtitle}
                  </p>

                  <ul className="mt-5 divide-y divide-[#c59638]/20">
                    {category.items.map((item) => (
                      <li
                        key={item.id}
                        className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-4"
                      >
                        <div>
                          <div className="flex flex-wrap items-baseline gap-x-2">
                            <span className="text-sm sm:text-base font-semibold text-[#241316]">
                              {item.name}
                            </span>
                            <span className="text-xs text-[#5e484c]">
                              · {item.unit}
                            </span>
                          </div>
                          <p className="text-xs text-[#5e484c] mt-0.5">{item.note}</p>
                        </div>
                        <span className="text-sm sm:text-base font-bold text-[#5e111f] tabular-nums whitespace-nowrap shrink-0">
                          ₹{item.price}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Primary Card Action */}
                <div className="mt-6 pt-4 border-t border-[#c59638]/25 flex items-center justify-between gap-4">
                  <span className="text-xs font-medium text-[#5e484c]">
                    Freshly packed to order
                  </span>
                  <button
                    type="button"
                    onClick={() => onOrderCategory(category)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#d96b18] hover:bg-[#c0580d] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e111f]"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Order Now</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

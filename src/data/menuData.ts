export interface MenuItem {
  id: string;
  name: string;
  unit: string;
  price: number;
  note: string;
}

export interface SpecialtyCategory {
  id: 'mithai' | 'namkeen' | 'restaurant' | 'gift-boxes';
  title: string;
  subtitle: string;
  priceRange: string;
  image: string;
  imageAlt: string;
  items: MenuItem[];
}

export interface CustomerReview {
  id: string;
  author: string;
  context: string;
  rating: number;
  date: string;
  quote: string;
}

export const SHOP_CONTACT = {
  brandName: 'MITTAL MISTHAN BHANDAR',
  phoneDisplay: '09802510025',
  phoneHref: 'tel:+919802510025',
  whatsappNumber: '919802510025',
  timings: '7:00 AM – 10:30 PM',
  daysOpen: 'Open All 7 Days',
  address: 'Mittal Misthan Bhandar, Near Dushera Ground, Punhana, Nuh, Haryana',
  googleRating: '4.0',
  reviewCount: '166+',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SHOP_CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_indian_mithai_feast_1797526721470.jpg',
  alt: 'Assorted pure desi ghee Kaju Katli, Motichoor Laddu, Gulab Jamun, and Saffron Rasmalai on brass platters at Mittal Misthan Bhandar',
};

export const SPECIALTY_CATEGORIES: SpecialtyCategory[] = [
  {
    id: 'mithai',
    title: 'Pure Desi Ghee Mithai',
    subtitle: 'Prepared fresh every morning with A2 cow ghee, saffron strands, and hand-picked dry fruits',
    priceRange: '₹60 – ₹580',
    image: '/src/assets/images/category_desi_ghee_mithai_1797526723079.jpg',
    imageAlt: 'Brass thali of pure desi ghee Kaju Katli, Motichoor Laddu, Gulab Jamun, and Rasmalai',
    items: [
      { id: 'kaju-katli', name: 'Kaju Katli', unit: '250g Box', price: 320, note: 'Goan cashews with pure silver leaf' },
      { id: 'motichoor-laddu', name: 'Motichoor Laddu', unit: '500g Box', price: 280, note: 'Fine boondi pearls in cardamom saffron ghee' },
      { id: 'gulab-jamun', name: 'Hot Gulab Jamun', unit: '2 Pieces', price: 60, note: 'Soft khoya dumplings in rose-cardamom syrup' },
      { id: 'rasmalai', name: 'Kesar Rasmalai', unit: '2 Pieces', price: 110, note: 'Chilled saffron-pistachio milk medallions' },
    ],
  },
  {
    id: 'namkeen',
    title: 'Crispy Namkeen & Snacks',
    subtitle: 'Served piping hot from our halwai kadhai with house-ground tamarind and mint chutneys',
    priceRange: '₹25 – ₹160',
    image: '/src/assets/images/category_namkeen_snacks_1797526720149.jpg',
    imageAlt: 'Crisp golden Samosas, Dal Kachori, Khaman Dhokla, and Dahi Papdi Chaat',
    items: [
      { id: 'samosa', name: 'Crispy Punjabi Samosa', unit: '1 Piece', price: 25, note: 'Spiced potato & green pea filling with chutney' },
      { id: 'kachori', name: 'Khasta Dal Kachori', unit: '2 Pieces', price: 60, note: 'Flaky crust stuffed with spiced moong dal' },
      { id: 'dhokla', name: 'Khaman Dhokla', unit: '250g Plate', price: 110, note: 'Steamed fluffy gram-flour squares with mustard tempering' },
      { id: 'chaat', name: 'Royal Dahi Papdi Chaat', unit: 'Full Plate', price: 120, note: 'Crisp wafers, chilled curd, pomegranate & sev' },
    ],
  },
  {
    id: 'restaurant',
    title: 'Family Restaurant & Thali',
    subtitle: 'Wholesome pure-vegetarian dine-in meals crafted for families across North and South Indian traditions',
    priceRange: '₹150 – ₹340',
    image: '/src/assets/images/category_family_thali_1797526723503.jpg',
    imageAlt: 'North Indian Thali, Chole Bhature, and South Indian Masala Dosa on family restaurant table',
    items: [
      { id: 'south-indian', name: 'South Indian Masala Dosa', unit: 'With Vada & Sambar', price: 150, note: 'Golden roasted dosa with coconut & tomato chutneys' },
      { id: 'chole-bhature', name: 'Amritsari Chole Bhature', unit: '2 Puffed Bhature', price: 160, note: 'Slow-simmered dark chole, pickle & spiced onions' },
      { id: 'special-thali', name: 'Mittal Royal Family Thali', unit: 'Full Meal', price: 320, note: 'Paneer curry, dal makhani, seasonal sabzi, raita, naan & sweet' },
      { id: 'north-indian-meal', name: 'North Indian Paneer & Dal Combo', unit: 'Full Plate', price: 260, note: 'Shahi paneer, butter dal, jeera rice & tandoori roti' },
    ],
  },
  {
    id: 'gift-boxes',
    title: 'Festive & Wedding Gift Boxes',
    subtitle: 'Gold-foiled heritage presentation boxes curated for Diwali, Rakhi, corporate gifting & Shaadi Bhaji',
    priceRange: '₹280 – ₹600',
    image: '/src/assets/images/category_festive_gift_boxes_1797526724328.jpg',
    imageAlt: 'Maroon and gold Indian wedding Shaadi Bhaji and festive mithai gift boxes',
    items: [
      { id: 'assorted-box', name: 'Classic Assorted Mithai Box', unit: '500g Box', price: 380, note: 'Four signature desi ghee sweets in gold tray' },
      { id: 'kaju-laddu-pack', name: 'Kaju Katli & Laddu Festive Pack', unit: '500g Box', price: 490, note: 'Balanced pairing for family visits & puja' },
      { id: 'shaadi-sample', name: 'Shaadi Bhaji Heritage Box', unit: '750g Box', price: 580, note: 'Traditional wedding sweet & dry fruit assortment' },
      { id: 'dryfruit-hamper', name: 'Royal Dry Fruit Mithai Box', unit: '500g Box', price: 600, note: 'Almond, pistachio, and cashew barfi selection' },
    ],
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    author: 'Rajesh Sharma',
    context: 'Family Visit · Chole Bhature & Gulab Jamun',
    rating: 5,
    date: '2 weeks ago',
    quote: 'Stopped by with family on Sunday morning. The Amritsari Chole Bhature came out hot and non-greasy, and their warm Gulab Jamun tasted genuinely homemade with pure desi ghee.',
  },
  {
    id: 'rev-2',
    author: 'Priya Agarwal',
    context: 'Wedding Shaadi Bhaji Order · 150 Boxes',
    rating: 4,
    date: '1 month ago',
    quote: 'Ordered 150 custom Shaadi Bhaji boxes for my brother’s wedding. Every box was packed cleanly the same morning with fresh Motichoor Laddu and Kaju Katli, and relatives praised the taste.',
  },
  {
    id: 'rev-3',
    author: 'Vikram Singhania',
    context: 'Evening Snacks & Diwali Mithai Counter',
    rating: 4,
    date: '3 weeks ago',
    quote: 'Reliable neighbourhood spot for evening Samosas, Dhokla, and festive sweets. During peak evening rush service takes a few extra minutes, but the freshness and hygiene never disappoint.',
  },
];

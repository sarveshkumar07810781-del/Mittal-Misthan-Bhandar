import { useState } from 'react';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { QuickOrderModal } from './components/QuickOrderModal';
import { ReviewsAndInquirySection } from './components/ReviewsAndInquirySection';
import { ShaadiBulkSection } from './components/ShaadiBulkSection';
import { SpecialtiesMenuSection } from './components/SpecialtiesMenuSection';
import { SpecialtyCategory } from './data/menuData';

export default function App() {
  const [modalCategory, setModalCategory] = useState<SpecialtyCategory | null>(null);
  const [preselectedOrderType, setPreselectedOrderType] = useState<string>('Pure Desi Ghee Mithai');

  const scrollToInquiryForm = (orderTypeLabel: string) => {
    setPreselectedOrderType(orderTypeLabel);
    const el = document.getElementById('quick-order');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fcf8f1] text-[#241316]">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <SpecialtiesMenuSection onOrderCategory={(cat) => setModalCategory(cat)} />
        <ShaadiBulkSection
          onSelectBulkInquiry={() =>
            scrollToInquiryForm('Bulk & Wedding Orders (Shaadi Bhaji Boxes)')
          }
        />
        <ReviewsAndInquirySection preselectedOrderType={preselectedOrderType} />
      </main>

      <Footer />

      <QuickOrderModal
        category={modalCategory}
        onClose={() => setModalCategory(null)}
        onSwitchToBulkForm={(title) => scrollToInquiryForm(title)}
      />
    </div>
  );
}

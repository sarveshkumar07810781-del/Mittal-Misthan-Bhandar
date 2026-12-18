import { useEffect, useState } from 'react';
import { MessageCircle, Minus, Plus, X } from 'lucide-react';
import { buildWhatsAppUrl, SpecialtyCategory } from '../data/menuData';

interface QuickOrderModalProps {
  category: SpecialtyCategory | null;
  onClose: () => void;
  onSwitchToBulkForm: (categoryTitle: string) => void;
}

export function QuickOrderModal({
  category,
  onClose,
  onSwitchToBulkForm,
}: QuickOrderModalProps) {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [pickupNote, setPickupNote] = useState('');

  useEffect(() => {
    if (!category) return;
    const initial: Record<string, number> = {};
    category.items.forEach((item, idx) => {
      initial[item.id] = idx === 0 ? 1 : 0;
    });
    setQuantities(initial);
    setPickupNote('');
  }, [category]);

  useEffect(() => {
    if (!category) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [category, onClose]);

  if (!category) return null;

  const updateQty = (id: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, Math.min(50, (prev[id] || 0) + delta)),
    }));
  };

  const selectedItems = category.items.filter((item) => (quantities[item.id] || 0) > 0);
  const totalAmount = selectedItems.reduce(
    (sum, item) => sum + item.price * (quantities[item.id] || 0),
    0
  );

  const whatsappSummary = selectedItems.length
    ? [
        `Namaste Mittal Misthan Bhandar! I would like to order from *${category.title}*:`,
        ...selectedItems.map(
          (item) =>
            `• ${item.name} (${item.unit}) × ${quantities[item.id]} = ₹${item.price * quantities[item.id]}`
        ),
        `Estimated Total: ₹${totalAmount}`,
        pickupNote.trim() ? `Note: ${pickupNote.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n')
    : `Namaste Mittal Misthan Bhandar! I would like to inquire about ordering from ${category.title}.`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#241316]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-order-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[#fcf8f1] rounded-xl border border-[#c59638]/50 shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#430a15] px-6 py-4 flex items-center justify-between gap-4 text-[#fcf8f1]">
          <div>
            <p className="text-xs font-medium text-[#e5c479]">Quick WhatsApp Order</p>
            <h3 id="quick-order-modal-title" className="font-display text-xl font-bold">
              {category.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order builder"
            className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#f4ead8] hover:bg-[#5e111f] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#e5c479]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Item Selector */}
        <div className="p-6 max-h-[65vh] overflow-y-auto divide-y divide-[#c59638]/25">
          {category.items.map((item) => {
            const qty = quantities[item.id] || 0;
            return (
              <div key={item.id} className="py-3.5 first:pt-0 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[#241316]">{item.name}</p>
                  <p className="text-xs text-[#5e484c] tabular-nums">
                    {item.unit} · ₹{item.price}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => updateQty(item.id, -1)}
                    aria-label={`Decrease quantity of ${item.name}`}
                    className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-[#5e111f]/25 bg-white text-[#430a15] hover:bg-[#f4ead8] transition-colors cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-7 text-center text-sm font-bold text-[#430a15] tabular-nums">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQty(item.id, 1)}
                    aria-label={`Increase quantity of ${item.name}`}
                    className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-[#5e111f]/25 bg-white text-[#430a15] hover:bg-[#f4ead8] transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}

          <div className="pt-4">
            <label htmlFor="modal-pickup-note" className="block text-xs font-semibold text-[#430a15] mb-1.5">
              Pickup / Delivery Note (Optional)
            </label>
            <input
              id="modal-pickup-note"
              type="text"
              value={pickupNote}
              onChange={(e) => setPickupNote(e.target.value)}
              placeholder="e.g., Pack for travel, less sugar syrup, or 6:30 PM pickup"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#c59638]/40 rounded-md text-[#241316] placeholder:text-[#5e484c]/60 focus:outline-2 focus:outline-[#d96b18]"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="bg-[#f4ead8] px-6 py-4 border-t border-[#c59638]/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs text-[#5e484c]">Estimated Counter Total</p>
            <p className="font-display text-2xl font-bold text-[#430a15] tabular-nums">
              ₹{totalAmount}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                onSwitchToBulkForm(category.title);
                onClose();
              }}
              className="px-4 py-2.5 text-xs font-semibold text-[#5e111f] border border-[#5e111f]/30 rounded-md hover:bg-white/70 transition-colors cursor-pointer whitespace-nowrap"
            >
              Use Inquiry Form
            </button>

            <a
              href={buildWhatsAppUrl(whatsappSummary)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#d96b18] hover:bg-[#c0580d] rounded-md transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Send Order on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

import { X } from 'lucide-react';
import type { ConsentChoice } from '../utils/analytics';

interface ConsentBannerProps {
  open: boolean;
  onChoice: (choice: Exclude<ConsentChoice, null>) => void;
  onClose: () => void;
}

export function ConsentBanner({ open, onChoice, onClose }: ConsentBannerProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-label="Analitikos sutikimo nustatymai"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-5 sm:max-w-sm z-40 rounded-xl bg-[#111521] border border-white/14 p-4 shadow-2xl"
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <h3 className="font-display text-sm font-semibold text-[#F5F7FF]">
          Analitikos slapukai
        </h3>
        <button
          type="button"
          onClick={onClose}
          aria-label="Uždaryti"
          className="text-[#AAB3C5] hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      <p className="text-xs text-[#AAB3C5] leading-relaxed mb-3.5">
        Jei sutinkate, gali būti naudojama „Google Analytics 4“ statistika svetainės kokybės
        gerinimui. Be sutikimo analitikos skriptai neįkeliami.
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onChoice('accepted')}
          className="flex-1 py-2 px-3 rounded-lg bg-[#5B8CFF] hover:bg-[#497CF5] text-xs font-semibold text-white transition-colors whitespace-nowrap cursor-pointer"
        >
          Sutinku
        </button>
        <button
          type="button"
          onClick={() => onChoice('declined')}
          className="flex-1 py-2 px-3 rounded-lg border border-white/14 hover:bg-white/5 text-xs font-medium text-[#F5F7FF] transition-colors whitespace-nowrap cursor-pointer"
        >
          Atmesti
        </button>
      </div>
    </div>
  );
}

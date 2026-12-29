import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqItems } from '../data/faq';
import { Reveal } from './Reveal';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="duk"
      className="py-20 sm:py-28 border-t border-white/8 scroll-mt-16"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <Reveal className="lg:col-span-4 space-y-3 lg:sticky lg:top-24">
            <p className="text-xs font-medium tracking-wide text-[#5B8CFF]">DUK</p>
            <h2
              id="faq-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-[#F5F7FF] tracking-tight"
            >
              Dažniausiai užduodami klausimai
            </h2>
            <p className="text-[15px] text-[#AAB3C5] leading-relaxed">
              Trumpai ir aiškiai apie svetainių kūrimo terminus, dizaino suderinimą, SEO ir
              paleidimą.
            </p>
          </Reveal>

          <div className="lg:col-span-8 space-y-3">
            {faqItems.map((item, idx) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const buttonId = `faq-button-${item.id}`;
              return (
                <Reveal key={item.id} delayMs={Math.min(idx * 35, 200)}>
                  <div
                    className={`rounded-2xl border transition-colors ${
                      isOpen
                        ? 'bg-[#171C2A] border-[#5B8CFF]/45'
                        : 'bg-[#111521] border-white/8 hover:border-white/18'
                    }`}
                  >
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(item.id)}
                      className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="font-display text-[15px] sm:text-base font-semibold text-[#F5F7FF] leading-snug">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#5B8CFF] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 text-sm sm:text-[15px] text-[#AAB3C5] leading-relaxed border-t border-white/6"
                      >
                        <p className="pt-4">{item.answer}</p>
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

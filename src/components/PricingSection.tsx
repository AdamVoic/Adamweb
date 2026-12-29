import { ArrowUpRight, Check } from 'lucide-react';
import { pricingPackages } from '../data/pricing';
import { Reveal } from './Reveal';

interface PricingSectionProps {
  onSelectPackage: (packageName: string) => void;
}

export function PricingSection({ onSelectPackage }: PricingSectionProps) {
  return (
    <section id="kainos" className="py-20 sm:py-28 border-t border-white/8 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-medium tracking-wide text-[#5B8CFF]">Kainodara</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F5F7FF] tracking-tight">
              Paslaugų paketai Jūsų projektui
            </h2>
            <p className="text-[15px] sm:text-base text-[#AAB3C5] leading-relaxed">
              Tiksli sąmata parengiama įvertinus puslapių skaičių, dizaino ir techninius poreikius.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {pricingPackages.map((pkg, idx) => (
            <Reveal key={pkg.id} delayMs={idx * 65} className="h-full">
              <div
                className={`h-full rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-8 border transition-colors ${
                  pkg.highlighted
                    ? 'bg-[#171C2A] border-[#5B8CFF]/60'
                    : 'bg-[#111521] border-white/8 hover:border-white/18'
                }`}
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-[#F5F7FF] tracking-tight">
                      {pkg.name}
                    </h3>
                    {pkg.highlighted && (
                      <span className="text-xs font-medium text-[#5B8CFF]">
                        Populiariausias
                      </span>
                    )}
                  </div>

                  <div className="py-4 border-y border-white/8">
                    <div className="font-display text-2xl font-bold text-[#F5F7FF] tracking-tight">
                      {pkg.priceLabel}
                    </div>
                  </div>

                  <ul className="space-y-3">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-[#D6DDF0]">
                        <Check className="w-4 h-4 text-[#5B8CFF] shrink-0 mt-0.5" aria-hidden="true" />
                        <span className="leading-snug">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg.name)}
                  className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    pkg.highlighted
                      ? 'bg-[#5B8CFF] hover:bg-[#497CF5] text-white'
                      : 'bg-white/6 hover:bg-white/12 text-[#F5F7FF] border border-white/10'
                  }`}
                >
                  {pkg.ctaLabel}
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

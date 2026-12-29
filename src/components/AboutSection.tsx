import { useState } from 'react';
import { Check, Layers } from 'lucide-react';
import { businessConfig } from '../data/business';
import { portfolioProjects } from '../data/projects';
import { Reveal } from './Reveal';

const STUDIO_PRINCIPLES = [
  'Individualus dizainas kiekvienam verslui',
  'Švari, šiuolaikiška ir patikima estetika',
  'Tiesioginis bendravimas be tarpininkų',
  'Pilnai pritaikyta mobilioji ir planšetės versija',
  'Techninis SEO ir paieškos sistemų paruošimas',
  'Sklandus svetainės paleidimas Jūsų domene',
];

export function AboutSection() {
  const [imgFailed, setImgFailed] = useState(false);
  const featuredA = portfolioProjects[0];
  const featuredB = portfolioProjects[4];

  return (
    <section id="apie" className="py-20 sm:py-28 border-t border-white/8 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Studio visual composition */}
          <Reveal className="lg:col-span-5">
            <div className="space-y-4">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-[#171C2A] relative">
                {imgFailed ? (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#171C2A] to-[#080A10]">
                    <Layers className="w-10 h-10 text-[#5B8CFF] mb-3" aria-hidden="true" />
                    <p className="font-display font-semibold text-[#F5F7FF]">
                      {businessConfig.brandName}
                    </p>
                  </div>
                ) : (
                  <img
                    src={businessConfig.ownerPhotoUrl}
                    alt={businessConfig.ownerPhotoAlt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                {featuredA && (
                  <div className="rounded-xl overflow-hidden border border-white/10 bg-[#171C2A]">
                    <div className="aspect-[16/10] overflow-hidden">
                      <img
                        src={featuredA.photoUrl}
                        alt={featuredA.photoAlt}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="px-3 py-2 text-xs text-[#D6DDF0] truncate">
                      {featuredA.shortTitle}
                    </div>
                  </div>
                )}
                {featuredB && (
                  <div className="rounded-xl overflow-hidden border border-white/10 bg-[#171C2A]">
                    <div className="aspect-[16/10] overflow-hidden">
                      <img
                        src={featuredB.photoUrl}
                        alt={featuredB.photoAlt}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="px-3 py-2 text-xs text-[#D6DDF0] truncate">
                      {featuredB.shortTitle}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Reveal>

          {/* Studio overview */}
          <Reveal delayMs={80} className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <p className="text-xs font-medium tracking-wide text-[#5B8CFF]">Apie studiją</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F5F7FF] tracking-tight">
                Apie Adam Studija
              </h2>
              <p className="text-[15px] sm:text-base text-[#AAB3C5] leading-relaxed max-w-2xl">
                „Adam Studija“ – individuali skaitmeninio dizaino ir interneto svetainių kūrimo
                studija Lietuvoje. Kuriame svetaines, kurios atspindi verslo profesionalumą, greitai
                veikia visuose įrenginiuose ir padeda lankytojams lengvai susisiekti.
              </p>
              <p className="text-[15px] sm:text-base text-[#AAB3C5] leading-relaxed max-w-2xl">
                Kiekvienas projektas pradedamas nuo aiškaus Jūsų veiklos ir tikslų aptarimo. Be
                vienodų šablonų ir sudėtingo žargono – nuo pirmo dizaino prototipo iki tvarkingai
                paleistos svetainės Jūsų domene.
              </p>
            </div>

            <div className="pt-6 border-t border-white/8 space-y-4">
              <h3 className="font-display text-sm font-semibold text-[#F5F7FF]">
                Kuo vadovaujamės darbe
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {STUDIO_PRINCIPLES.map((principle) => (
                  <li key={principle} className="flex items-start gap-2.5 text-sm text-[#D6DDF0]">
                    <Check className="w-4 h-4 text-[#5B8CFF] shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="leading-snug">{principle}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

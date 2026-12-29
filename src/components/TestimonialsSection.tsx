import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ChevronLeft, ChevronRight, Monitor, Smartphone, Star, User } from 'lucide-react';
import { verifiedTestimonials, type VerifiedTestimonial } from '../data/testimonials';
import { portfolioProjects } from '../data/projects';
import { Reveal } from './Reveal';

function VerifiedAvatar({ item }: { item: VerifiedTestimonial }) {
  const [failed, setFailed] = useState(false);

  if (!item.avatarUrl) return null;

  return (
    <div className="w-12 h-12 rounded-full overflow-hidden border border-white/14 bg-[#111521] shrink-0">
      {failed ? (
        <div className="w-full h-full flex items-center justify-center text-[#AAB3C5]">
          <User className="w-5 h-5" aria-hidden="true" />
        </div>
      ) : (
        <img
          src={item.avatarUrl}
          alt={item.avatarAlt ?? item.name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover object-center"
        />
      )}
    </div>
  );
}

export function TestimonialsSection() {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const hasVerified = verifiedTestimonials.length > 0;
  const totalSlides = hasVerified ? verifiedTestimonials.length : portfolioProjects.length;

  const updateActiveFromScroll = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const cards = Array.from(el.querySelectorAll<HTMLElement>('[data-review-card]'));
    if (!cards.length) return;
    const scrollLeft = el.scrollLeft;
    let closest = 0;
    let minDiff = Infinity;
    cards.forEach((card, i) => {
      const diff = Math.abs(card.offsetLeft - el.offsetLeft - scrollLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closest = i;
      }
    });
    setActiveSlide(closest);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateActiveFromScroll, { passive: true });
    return () => el.removeEventListener('scroll', updateActiveFromScroll);
  }, [updateActiveFromScroll]);

  const scrollToIndex = useCallback(
    (index: number) => {
      const el = scrollerRef.current;
      if (!el) return;
      const clamped = Math.max(0, Math.min(index, totalSlides - 1));
      const cards = el.querySelectorAll<HTMLElement>('[data-review-card]');
      const target = cards[clamped];
      if (target) {
        el.scrollTo({
          left: target.offsetLeft - el.offsetLeft,
          behavior: 'smooth',
        });
        setActiveSlide(clamped);
      }
    },
    [totalSlides],
  );

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollToIndex(activeSlide + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollToIndex(activeSlide - 1);
    }
  };

  return (
    <section
      id="atsiliepimai"
      className="py-20 sm:py-28 border-t border-white/8 scroll-mt-16"
      aria-labelledby="reviews-heading"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-9">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium tracking-wide text-[#5B8CFF]">
                {hasVerified ? 'Klientų patirtys' : 'Projektų apžvalgos'}
              </p>
              <h2
                id="reviews-heading"
                className="font-display text-3xl sm:text-4xl font-bold text-[#F5F7FF] tracking-tight"
              >
                {hasVerified ? 'Klientų atsiliepimai' : 'Projektų apžvalgos'}
              </h2>
              <p className="text-sm sm:text-[15px] text-[#AAB3C5] leading-relaxed">
                {hasVerified
                  ? 'Tikri klientų atsiliepimai apie sukurtas interneto svetaines ir bendradarbiavimą.'
                  : 'Kiekvieno sukurto projekto vizualinė kryptis, funkcijų išdėstymas ir mobiliosios versijos sprendimai.'}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => scrollToIndex(activeSlide - 1)}
                disabled={activeSlide === 0}
                aria-label="Ankstesnė kortelė"
                className="w-11 h-11 rounded-lg border border-white/12 bg-[#111521] text-[#F5F7FF] hover:border-[#5B8CFF]/50 disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollToIndex(activeSlide + 1)}
                disabled={activeSlide >= totalSlides - 1}
                aria-label="Kita kortelė"
                className="w-11 h-11 rounded-lg border border-white/12 bg-[#111521] text-[#F5F7FF] hover:border-[#5B8CFF]/50 disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Horizontal slider with keyboard and touch support */}
        <div
          ref={scrollerRef}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          aria-label={hasVerified ? 'Klientų atsiliepimų juosta' : 'Projektų apžvalgų juosta'}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar scroll-smooth rounded-xl focus-visible:outline-offset-4"
        >
          {hasVerified
            ? verifiedTestimonials.map((item) => (
                <article
                  key={item.id}
                  data-review-card
                  className="snap-start shrink-0 w-[86%] sm:w-[46%] lg:w-[32%] rounded-2xl bg-[#171C2A] border border-white/8 hover:border-[#5B8CFF]/35 transition-colors p-6 sm:p-7 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-3.5">
                      <VerifiedAvatar item={item} />
                      <div className="min-w-0">
                        <h3 className="font-display text-base font-semibold text-[#F5F7FF] truncate">
                          {item.name}
                        </h3>
                        {item.company && (
                          <p className="text-xs text-[#AAB3C5] truncate">{item.company}</p>
                        )}
                      </div>
                    </div>

                    {typeof item.rating === 'number' && item.rating > 0 && (
                      <div
                        className="flex items-center gap-1"
                        aria-label={`Įvertinimas: ${item.rating} iš 5`}
                      >
                        {Array.from({ length: Math.min(5, Math.round(item.rating)) }).map((_, i) => (
                          <Star
                            key={i}
                            className="w-3.5 h-3.5 fill-[#5B8CFF] text-[#5B8CFF]"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                    )}

                    <blockquote className="text-sm sm:text-[15px] text-[#DCE2F2] leading-relaxed">
                      „{item.quote}“
                    </blockquote>
                  </div>

                  <div className="pt-4 border-t border-white/8 flex flex-wrap items-center justify-between gap-2 text-xs text-[#8A94AA]">
                    <span>{item.serviceCategory}</span>
                    {item.date && <span>{item.date}</span>}
                  </div>
                </article>
              ))
            : portfolioProjects.map((project) => (
                <article
                  key={project.id}
                  data-review-card
                  className="snap-start shrink-0 w-[86%] sm:w-[46%] lg:w-[32%] rounded-2xl bg-[#171C2A] border border-white/8 hover:border-[#5B8CFF]/35 transition-colors overflow-hidden flex flex-col"
                >
                  <div className="relative h-40 bg-[#0B0E16] border-b border-white/8 overflow-hidden">
                    <img
                      src={project.photoUrl}
                      alt={project.photoAlt}
                      loading="lazy"
                      style={{
                        objectPosition: `50% ${Math.round((project.photoFocusY ?? 0.5) * 100)}%`,
                      }}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                    <div className="space-y-4">
                      <div>
                        <div className="text-xs text-[#AAB3C5] mb-1">
                          {project.category} · {project.statusLabel}
                        </div>
                        <h3 className="font-display text-lg font-bold text-[#F5F7FF] tracking-tight">
                          {project.title}
                        </h3>
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-start gap-2.5 text-sm text-[#D6DDF0]">
                          <Monitor
                            className="w-4 h-4 text-[#5B8CFF] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <p className="leading-snug">{project.designFocus}</p>
                        </div>
                        <div className="flex items-start gap-2.5 text-sm text-[#AAB3C5]">
                          <Smartphone
                            className="w-4 h-4 text-[#8B5CF6] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <p className="leading-snug">{project.mobileFocus}</p>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/8 flex items-center justify-between text-xs">
                      <span className="text-[#8A94AA]">{project.statusLabel}</span>
                      <a
                        href="#darbai"
                        className="font-medium text-[#5B8CFF] hover:text-[#7DA4FF] transition-colors whitespace-nowrap"
                      >
                        Žiūrėti portfolio
                      </a>
                    </div>
                  </div>
                </article>
              ))}
        </div>

        {/* Navigation dots */}
        <div
          className="flex items-center gap-2 mt-4"
          role="tablist"
          aria-label={hasVerified ? 'Atsiliepimų puslapiai' : 'Projektų apžvalgų puslapiai'}
        >
          {Array.from({ length: totalSlides }).map((_, idx) => {
            const isActive = idx === activeSlide;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Rodyti ${idx + 1} kortelę`}
                onClick={() => scrollToIndex(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  isActive ? 'w-7 bg-[#5B8CFF]' : 'w-2 bg-white/20 hover:bg-white/35'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

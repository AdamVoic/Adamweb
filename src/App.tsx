import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDownRight, Menu, X } from 'lucide-react';
import { businessConfig } from './data/business';
import { portfolioProjects } from './data/projects';
import { BrandLogo } from './components/BrandLogo';
import { HeroScene3D } from './components/HeroScene3D';
import { PortfolioSection } from './components/PortfolioSection';
import { ServicesSection } from './components/ServicesSection';
import { WorkflowSection } from './components/WorkflowSection';
import { PricingSection } from './components/PricingSection';
import { AboutSection } from './components/AboutSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { ConsentBanner } from './components/ConsentBanner';
import {
  getStoredConsent,
  loadGoogleAnalyticsIfConfigured,
  saveConsent,
  type ConsentChoice,
} from './utils/analytics';

const NAV_LINKS = [
  { id: 'pradzia', href: '#pradzia', label: 'Pradžia' },
  { id: 'paslaugos', href: '#paslaugos', label: 'Paslaugos' },
  { id: 'darbai', href: '#darbai', label: 'Darbai' },
  { id: 'apie', href: '#apie', label: 'Apie studiją' },
  { id: 'eiga', href: '#eiga', label: 'Darbo eiga' },
  { id: 'kontaktai', href: '#kontaktai', label: 'Kontaktai' },
];

export default function App() {
  const [activeHeroProject, setActiveHeroProject] = useState(0);
  const [activeSection, setActiveSection] = useState('pradzia');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [preselectedTopic, setPreselectedTopic] = useState('');
  const [consentOpen, setConsentOpen] = useState(false);
  const autoCyclePausedUntilRef = useRef(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (Date.now() < autoCyclePausedUntilRef.current) return;
      setActiveHeroProject((prev) => (prev + 1) % portfolioProjects.length);
    }, 4800);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const observedIds = NAV_LINKS.map((link) => link.id);
    const elements = observedIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (!elements.length || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const existing = getStoredConsent();
    if (existing === 'accepted') {
      loadGoogleAnalyticsIfConfigured();
    }
    if (existing === null && businessConfig.analytics.gaMeasurementId.trim() !== '') {
      const timer = window.setTimeout(() => setConsentOpen(true), 12000);
      return () => window.clearTimeout(timer);
    }
  }, []);

  const handleSelectHeroIndex = useCallback((idx: number) => {
    autoCyclePausedUntilRef.current = Date.now() + 14000;
    setActiveHeroProject(idx);
  }, []);

  const handleSelectHeroById = useCallback(
    (projectId: string) => {
      const idx = portfolioProjects.findIndex((p) => p.id === projectId);
      if (idx !== -1) {
        handleSelectHeroIndex(idx);
      }
    },
    [handleSelectHeroIndex],
  );

  const scrollToContactWithTopic = useCallback((topic: string) => {
    setPreselectedTopic(topic);
    setMobileMenuOpen(false);
    const el = document.getElementById('kontaktai');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleConsentChoice = (choice: Exclude<ConsentChoice, null>) => {
    saveConsent(choice);
    setConsentOpen(false);
  };

  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-[#080A10] text-[#F5F7FF] flex flex-col">
      {/* Top Navigation */}
      <header className="sticky top-0 z-30 h-16 bg-[#080A10]/95 backdrop-blur-md border-b border-white/8">
        <div className="max-w-7xl h-full mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
          <a href="#pradzia" className="whitespace-nowrap shrink-0" aria-label="Adam Studija pradžia">
            <BrandLogo />
          </a>

          <nav
            aria-label="Pagrindinė navigacija"
            className="hidden lg:flex items-center gap-6 xl:gap-7 text-[13px] font-medium"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 transition-colors whitespace-nowrap shrink-0 ${
                    isActive ? 'text-[#F5F7FF]' : 'text-[#AAB3C5] hover:text-[#F5F7FF]'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#5B8CFF] to-[#8B5CF6] transition-all duration-300 origin-center ${
                      isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#kontaktai"
              className="hidden lg:inline-flex items-center px-4 py-2 rounded-lg bg-[#5B8CFF] hover:bg-[#497CF5] text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0"
            >
              Gauti pasiūlymą
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Uždaryti meniu' : 'Atidaryti meniu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden w-10 h-10 rounded-lg border border-white/12 flex items-center justify-center text-[#F5F7FF] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile / tablet drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0D101A] border-b border-white/10 px-5 py-4 space-y-1 shadow-2xl">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block py-2.5 px-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#F5F7FF] bg-white/5'
                      : 'text-[#D6DDF0] hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="#kontaktai"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 inline-flex w-full items-center justify-center py-2.5 px-4 rounded-lg bg-[#5B8CFF] hover:bg-[#497CF5] text-sm font-semibold text-white"
            >
              Gauti pasiūlymą
            </a>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section
          id="pradzia"
          className="relative overflow-hidden py-12 sm:py-16 lg:py-20"
        >
          {/* Subtle atmospheric light reflection */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 right-0 w-[680px] h-[540px] rounded-full opacity-25"
            style={{
              background:
                'radial-gradient(circle, rgba(91, 140, 255, 0.24) 0%, rgba(139, 92, 246, 0.1) 42%, transparent 72%)',
            }}
          />

          <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
              {/* Left typography */}
              <div className="lg:col-span-6 space-y-6">
                <h1
                  className="font-display font-bold text-[#F5F7FF] tracking-tight leading-[1.08]"
                  style={{ fontSize: 'clamp(2.3rem, 4.3vw, 3.85rem)' }}
                >
                  Svetainės, kurios išskiria Jūsų verslą
                </h1>

                <p className="text-base sm:text-lg text-[#AAB3C5] leading-relaxed max-w-xl">
                  Adam Studija kuria individualias, modernias ir patogias interneto svetaines
                  Lietuvos verslams. Pasirūpiname dizainu, programavimu, SEO ir visu svetainės
                  paleidimu.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="#darbai"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#5B8CFF] hover:bg-[#497CF5] text-sm font-semibold text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    Peržiūrėti darbus
                    <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#kontaktai"
                    className="inline-flex items-center px-6 py-3 rounded-lg border border-white/15 hover:border-white/30 hover:bg-white/5 text-sm font-medium text-[#F5F7FF] transition-colors whitespace-nowrap shrink-0"
                  >
                    Gauti pasiūlymą
                  </a>
                </div>

                <p className="text-xs sm:text-sm text-[#AAB3C5] pt-1">
                  {businessConfig.tagline}
                </p>
              </div>

              {/* Right interactive 3D laptop & smartphone scene */}
              <div className="lg:col-span-6 h-[380px] sm:h-[460px] lg:h-[520px]">
                <HeroScene3D
                  projects={portfolioProjects}
                  activeIndex={activeHeroProject}
                  onSelectIndex={handleSelectHeroIndex}
                />
              </div>
            </div>
          </div>
        </section>

        <ServicesSection onRequestService={scrollToContactWithTopic} />

        <PortfolioSection
          onSelectForHero={handleSelectHeroById}
          onRequestSimilar={(title) => scrollToContactWithTopic(`Panaši svetainė: ${title}`)}
        />

        <TestimonialsSection />

        <AboutSection />

        <WorkflowSection />

        <PricingSection
          onSelectPackage={(pkgName) => scrollToContactWithTopic(`Paketas: ${pkgName}`)}
        />

        <FaqSection />

        <ContactSection preselectedTopic={preselectedTopic} />
      </main>

      {/* Footer */}
      <footer className="border-t border-white/8 py-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8A94AA]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <BrandLogo />
            <span aria-hidden="true">·</span>
            <span>© {currentYear} Visos teisės saugomos</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a href="#paslaugos" className="hover:text-[#F5F7FF] transition-colors">
              Paslaugos
            </a>
            <a href="#darbai" className="hover:text-[#F5F7FF] transition-colors">
              Darbai
            </a>
            <a href="#duk" className="hover:text-[#F5F7FF] transition-colors">
              DUK
            </a>
            <a href="#kontaktai" className="hover:text-[#F5F7FF] transition-colors">
              Kontaktai
            </a>
            <button
              type="button"
              onClick={() => setConsentOpen(true)}
              className="hover:text-[#F5F7FF] transition-colors cursor-pointer"
            >
              Slapukų nustatymai
            </button>
          </div>
        </div>
      </footer>

      <ConsentBanner
        open={consentOpen}
        onChoice={handleConsentChoice}
        onClose={() => setConsentOpen(false)}
      />
    </div>
  );
}

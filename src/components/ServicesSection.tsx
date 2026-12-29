import { useEffect, useState, type PointerEvent } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  Check,
  Cloud,
  Globe,
  Radar,
  RefreshCw,
  Search,
  X,
} from 'lucide-react';
import { servicesList, type ServiceIconKey, type ServiceItem } from '../data/services';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  onRequestService: (serviceTitle: string) => void;
}

function ServiceIcon({ name, className = 'w-5 h-5 text-[#5B8CFF]' }: { name: ServiceIconKey; className?: string }) {
  switch (name) {
    case 'globe':
      return <Globe className={className} aria-hidden="true" />;
    case 'refresh':
      return <RefreshCw className={className} aria-hidden="true" />;
    case 'search':
      return <Search className={className} aria-hidden="true" />;
    case 'bar-chart':
      return <BarChart3 className={className} aria-hidden="true" />;
    case 'radar':
      return <Radar className={className} aria-hidden="true" />;
    case 'cloud':
      return <Cloud className={className} aria-hidden="true" />;
  }
}

function ServiceCard({
  service,
  onOpen,
}: {
  service: ServiceItem;
  onOpen: (service: ServiceItem) => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMove = (e: PointerEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 5.5,
      ry: (px - 0.5) * 5.5,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <button
      type="button"
      onClick={() => onOpen(service)}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
      }}
      className="group relative w-full h-full text-left rounded-2xl bg-[#171C2A] border border-white/8 hover:border-[#5B8CFF]/45 p-6 sm:p-8 flex flex-col justify-between gap-7 transition-[transform,border-color] duration-200 ease-out overflow-hidden will-change-transform cursor-pointer"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${tilt.gx}% ${tilt.gy}%, rgba(91, 140, 255, 0.14), rgba(139, 92, 246, 0.06) 48%, transparent 72%)`,
        }}
      />

      <div className="relative z-10 flex items-center justify-between gap-3 w-full">
        <div className="w-11 h-11 rounded-xl bg-[#111521] border border-white/10 group-hover:border-[#5B8CFF]/35 flex items-center justify-center transition-colors">
          <ServiceIcon name={service.icon} />
        </div>
        <span className="font-mono text-xs tabular-nums text-[#7C869E]">
          {service.index}
        </span>
      </div>

      <div className="relative z-10 space-y-2.5 flex-1">
        <h3 className="font-display text-lg sm:text-xl font-semibold text-[#F5F7FF] tracking-tight">
          {service.title}
        </h3>
        <p className="text-sm sm:text-[15px] text-[#AAB3C5] leading-relaxed">
          {service.description}
        </p>
      </div>

      <div className="relative z-10 pt-2 border-t border-white/8 flex items-center justify-between text-xs font-medium text-[#5B8CFF] w-full">
        <span>Sužinoti daugiau</span>
        <ArrowUpRight
          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </div>
    </button>
  );
}

function ServiceModal({
  service,
  onClose,
  onRequestService,
}: {
  service: ServiceItem | null;
  onClose: () => void;
  onRequestService: (serviceTitle: string) => void;
}) {
  useEffect(() => {
    if (!service) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#111521] border border-white/12 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 p-5 sm:p-6 border-b border-white/8 sticky top-0 bg-[#111521] z-10">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-[#171C2A] border border-white/10 flex items-center justify-center shrink-0">
              <ServiceIcon name={service.icon} />
            </div>
            <div className="min-w-0">
              <span className="font-mono text-xs tabular-nums text-[#5B8CFF]">
                {service.index} · Paslauga
              </span>
              <h3
                id="service-modal-title"
                className="font-display text-xl sm:text-2xl font-bold text-[#F5F7FF] tracking-tight"
              >
                {service.title}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Uždaryti paslaugos aprašymą"
            className="w-10 h-10 rounded-lg border border-white/12 text-[#AAB3C5] hover:text-white hover:border-white/25 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-6">
          <p className="text-sm sm:text-[15px] text-[#DCE2F2] leading-relaxed">
            {service.detailedDescription}
          </p>

          <div className="rounded-xl bg-[#171C2A] border border-white/8 p-5 space-y-3">
            <h4 className="font-display text-sm font-semibold text-[#F5F7FF]">
              Kas įtraukta į paslaugą
            </h4>
            <ul className="space-y-2.5">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#D6DDF0]">
                  <Check className="w-4 h-4 text-[#5B8CFF] shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-1.5">
            <h4 className="font-display text-sm font-semibold text-[#F5F7FF]">Kam tinka</h4>
            <p className="text-sm text-[#AAB3C5] leading-relaxed">{service.idealFor}</p>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-white/8">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-lg border border-white/14 text-sm font-medium text-[#D6DDF0] hover:bg-white/5 transition-colors whitespace-nowrap cursor-pointer"
            >
              Uždaryti
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestService(service.title);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#5B8CFF] hover:bg-[#497CF5] text-sm font-semibold text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              Aptarti šią paslaugą
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ServicesSection({ onRequestService }: ServicesSectionProps) {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  return (
    <section id="paslaugos" className="py-20 sm:py-28 border-t border-white/8 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-medium tracking-wide text-[#5B8CFF]">Paslaugos</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F5F7FF] tracking-tight">
              Skaitmeniniai sprendimai Jūsų verslui
            </h2>
            <p className="text-[15px] sm:text-base text-[#AAB3C5] leading-relaxed">
              Nuo pirmos dizaino idėjos iki profesionaliai veikiančios interneto svetainės.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {servicesList.map((service, idx) => (
            <Reveal key={service.id} delayMs={Math.min(idx * 45, 200)} className="h-full">
              <ServiceCard service={service} onOpen={setSelectedService} />
            </Reveal>
          ))}
        </div>
      </div>

      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onRequestService={onRequestService}
      />
    </section>
  );
}

import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, Download, FileText, Mail, Phone } from 'lucide-react';
import { businessConfig } from '../data/business';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  preselectedTopic: string;
}

const SERVICE_OPTIONS = [
  'Interneto svetainių kūrimas',
  'Svetainių atnaujinimas',
  'SEO optimizacija',
  'Google Analytics',
  'Google Search Console',
  'Svetainės paleidimas',
  'Paketas: Pradinis',
  'Paketas: Verslo',
  'Paketas: Individualus',
];

interface PreparedInquiry {
  summaryText: string;
  mailtoUrl: string;
  subject: string;
}

export function ContactSection({ preselectedTopic }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [selectedService, setSelectedService] = useState(
    preselectedTopic || SERVICE_OPTIONS[0],
  );
  const [description, setDescription] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [prepared, setPrepared] = useState<PreparedInquiry | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedTopic) {
      setSelectedService(preselectedTopic);
    }
  }, [preselectedTopic]);

  const buildEmailBody = () => {
    return [
      `Vardas: ${name.trim()}`,
      company.trim() ? `Įmonės pavadinimas: ${company.trim()}` : null,
      `El. paštas arba telefono numeris: ${contactInfo.trim()}`,
      `Norima paslauga: ${selectedService.trim()}`,
      '',
      'Projekto aprašymas:',
      description.trim(),
    ]
      .filter((line): line is string => line !== null)
      .join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError('Prašome įrašyti savo vardą.');
      return;
    }
    if (contactInfo.trim().length < 5) {
      setError('Prašome įrašyti el. pašto adresą arba telefono numerį.');
      return;
    }
    if (description.trim().length < 8) {
      setError('Prašome trumpai aprašyti projektą (bent 8 simbolių).');
      return;
    }

    const subject = `${businessConfig.emailSubjectPrefix} – ${selectedService.trim()}`;
    const body = buildEmailBody();
    const summaryText = `Kam: ${businessConfig.email}\nTema: ${subject}\n\n${body}`;
    const mailtoUrl = `mailto:${businessConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setPrepared({
      summaryText,
      mailtoUrl,
      subject,
    });
    setCopied(false);
  };

  const handleCopySummary = async () => {
    if (!prepared) return;
    try {
      await navigator.clipboard.writeText(prepared.summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setError('Nepavyko nukopijuoti automatiškai. Pažymėkite tekstą rankiniu būdu.');
    }
  };

  const handleDownloadTxt = () => {
    if (!prepared) return;
    const blob = new Blob([prepared.summaryText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'adam-studija-uzklausa.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <section id="kontaktai" className="py-20 sm:py-28 border-t border-white/8 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Direct contacts */}
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-medium tracking-wide text-[#5B8CFF]">Kontaktai</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F5F7FF] tracking-tight">
                Pradėkime Jūsų projektą
              </h2>
              <p className="text-[15px] text-[#AAB3C5] leading-relaxed">
                Papasakokite apie savo verslą ir norimą svetainę. Paruoškime individualų
                pasiūlymą.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={businessConfig.phoneHref}
                className="flex items-center justify-between gap-4 p-4 rounded-xl bg-[#171C2A] border border-white/8 hover:border-[#5B8CFF]/45 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[#111521] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-[#5B8CFF]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-[#8A94AA]">Telefonas</div>
                    <div className="text-sm sm:text-base font-medium text-[#F5F7FF] tabular-nums truncate">
                      {businessConfig.phoneDisplay}
                    </div>
                  </div>
                </div>
                <span className="text-xs font-medium text-[#5B8CFF] whitespace-nowrap shrink-0">
                  Skambinti
                </span>
              </a>

              <a
                href={businessConfig.emailHref}
                className="flex items-center justify-between gap-4 p-4 rounded-xl bg-[#171C2A] border border-white/8 hover:border-[#5B8CFF]/45 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[#111521] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-[#5B8CFF]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-[#8A94AA]">El. paštas</div>
                    <div className="text-sm sm:text-base font-medium text-[#F5F7FF] truncate">
                      {businessConfig.email}
                    </div>
                  </div>
                </div>
                <span className="text-xs font-medium text-[#5B8CFF] whitespace-nowrap shrink-0">
                  Rašyti
                </span>
              </a>
            </div>
          </Reveal>

          {/* Inquiry preparation form */}
          <Reveal delayMs={70} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl bg-[#171C2A] border border-white/8 p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#D6DDF0]">
                    Vardas
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jūsų vardas"
                    className="w-full rounded-lg bg-[#080A10] border border-white/12 px-3.5 py-2.5 text-sm text-[#F5F7FF] placeholder:text-[#667085] focus:border-[#5B8CFF] transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-company" className="block text-xs font-medium text-[#D6DDF0]">
                    Įmonės pavadinimas
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Jūsų įmonė arba veikla"
                    className="w-full rounded-lg bg-[#080A10] border border-white/12 px-3.5 py-2.5 text-sm text-[#F5F7FF] placeholder:text-[#667085] focus:border-[#5B8CFF] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-info" className="block text-xs font-medium text-[#D6DDF0]">
                    El. paštas arba telefono numeris
                  </label>
                  <input
                    id="contact-info"
                    type="text"
                    required
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder="+370 6XX XXXXX arba el. paštas"
                    className="w-full rounded-lg bg-[#080A10] border border-white/12 px-3.5 py-2.5 text-sm text-[#F5F7FF] placeholder:text-[#667085] focus:border-[#5B8CFF] transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-service" className="block text-xs font-medium text-[#D6DDF0]">
                    Norimos paslaugos pasirinkimas
                  </label>
                  <input
                    id="contact-service"
                    list="adam-service-options"
                    type="text"
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    placeholder="Pasirinkite arba įrašykite"
                    className="w-full rounded-lg bg-[#080A10] border border-white/12 px-3.5 py-2.5 text-sm text-[#F5F7FF] placeholder:text-[#667085] focus:border-[#5B8CFF] transition-colors"
                  />
                  <datalist id="adam-service-options">
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} />
                    ))}
                  </datalist>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="block text-xs font-medium text-[#D6DDF0]">
                  Projekto aprašymas
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Trumpai aprašykite savo verslą, tikslus ar esamos svetainės adresą..."
                  className="w-full rounded-lg bg-[#080A10] border border-white/12 px-3.5 py-2.5 text-sm text-[#F5F7FF] placeholder:text-[#667085] focus:border-[#5B8CFF] transition-colors resize-y"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm text-rose-400">
                  {error}
                </p>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <p className="text-xs text-[#8A94AA]">
                  Užklausa nebus išsiųsta automatiškai – paruošime santrauką, kurią galėsite
                  nukopijuoti, atsisiųsti arba atidaryti el. pašte.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#5B8CFF] hover:bg-[#497CF5] text-sm font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  Paruošti užklausą
                </button>
              </div>

              {prepared && (
                <div
                  className="rounded-xl bg-[#080A10] border border-[#5B8CFF]/40 p-5 space-y-4 mt-2"
                  aria-live="polite"
                >
                  <div className="space-y-1">
                    <h3 className="font-display text-base font-semibold text-[#F5F7FF]">
                      Užklausos santrauka paruošta
                    </h3>
                    <p className="text-xs text-[#AAB3C5] leading-relaxed">
                      Norėdami pateikti užklausą, paspauskite žemiau esantį mygtuką, kad atidarytumėte
                      el. pašto programą, arba nukopijuokite / atsisiųskite tekstą.
                    </p>
                  </div>

                  <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-[#DCE2F2] bg-[#111521] border border-white/8 rounded-lg p-4 max-h-56 overflow-y-auto">
                    {prepared.summaryText}
                  </pre>

                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={prepared.mailtoUrl}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#5B8CFF] text-white text-xs font-semibold hover:bg-[#497CF5] transition-colors whitespace-nowrap"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      Atidaryti el. pašto programą
                    </a>

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-white/15 text-[#F5F7FF] text-xs font-medium hover:bg-white/5 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#5B8CFF]" aria-hidden="true" />
                          Nukopijuota
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          Kopijuoti santrauką
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleDownloadTxt}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-white/15 text-[#F5F7FF] text-xs font-medium hover:bg-white/5 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      Atsisiųsti kaip TXT
                    </button>
                  </div>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

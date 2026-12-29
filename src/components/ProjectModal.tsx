import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, ExternalLink, Monitor, Smartphone, X } from 'lucide-react';
import type { PortfolioProject } from '../data/projects';
import { DesktopFramePreview, PhoneFramePreview } from './ProjectMockupPreview';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onRequestSimilar: (projectTitle: string) => void;
}

export function ProjectModal({
  project,
  onClose,
  onRequestSimilar,
}: ProjectModalProps) {
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile' | 'both'>('both');

  useEffect(() => {
    setViewMode('both');
  }, [project]);

  useEffect(() => {
    if (!project) return;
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
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#111521] border border-white/12 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 p-5 sm:p-6 border-b border-white/8 sticky top-0 bg-[#111521] z-10">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#AAB3C5] mb-1">
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.statusLabel}</span>
            </div>
            <h3
              id="project-modal-title"
              className="font-display text-xl sm:text-2xl font-bold text-[#F5F7FF] tracking-tight"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Uždaryti peržiūrą"
            className="w-10 h-10 rounded-lg border border-white/12 text-[#AAB3C5] hover:text-white hover:border-white/25 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-6">
          {/* Device mode toggle */}
          <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#080A10] border border-white/8">
            <button
              type="button"
              onClick={() => setViewMode('both')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                viewMode === 'both' ? 'bg-[#1D2436] text-[#F5F7FF]' : 'text-[#AAB3C5] hover:text-white'
              }`}
            >
              Abu įrenginiai
            </button>
            <button
              type="button"
              onClick={() => setViewMode('desktop')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                viewMode === 'desktop' ? 'bg-[#1D2436] text-[#F5F7FF]' : 'text-[#AAB3C5] hover:text-white'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
              Kompiuteris
            </button>
            <button
              type="button"
              onClick={() => setViewMode('mobile')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                viewMode === 'mobile' ? 'bg-[#1D2436] text-[#F5F7FF]' : 'text-[#AAB3C5] hover:text-white'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
              Telefonas
            </button>
          </div>

          {/* Preview stage */}
          <div className="rounded-xl bg-[#080A10] border border-white/8 p-4 sm:p-8 flex flex-col lg:flex-row items-center justify-center gap-6">
            {viewMode === 'both' && (
              <>
                <div className="w-full lg:w-[72%]">
                  <DesktopFramePreview project={project} />
                </div>
                <div className="w-[180px] sm:w-[200px] lg:w-[22%] shrink-0">
                  <PhoneFramePreview project={project} />
                </div>
              </>
            )}
            {viewMode === 'desktop' && (
              <div className="w-full max-w-3xl">
                <DesktopFramePreview project={project} />
              </div>
            )}
            {viewMode === 'mobile' && (
              <div className="w-[240px] sm:w-[265px]">
                <PhoneFramePreview project={project} />
              </div>
            )}
          </div>

          {/* Project narrative */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2">
            <div className="md:col-span-7 space-y-4">
              <div className="space-y-2">
                <h4 className="font-display text-base font-semibold text-[#F5F7FF]">
                  Apie projektą
                </h4>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#AAB3C5]">
                  {project.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#171C2A] border border-white/8 p-4 space-y-1.5">
                  <div className="text-xs font-medium text-[#5B8CFF]">Dizaino kryptis</div>
                  <p className="text-xs sm:text-sm text-[#D6DDF0] leading-relaxed">
                    {project.designFocus}
                  </p>
                </div>
                <div className="rounded-xl bg-[#171C2A] border border-white/8 p-4 space-y-1.5">
                  <div className="text-xs font-medium text-[#5B8CFF]">Mobilioji versija</div>
                  <p className="text-xs sm:text-sm text-[#D6DDF0] leading-relaxed">
                    {project.mobileFocus}
                  </p>
                </div>
              </div>
            </div>

            <div className="md:col-span-5 space-y-2.5">
              <h4 className="font-display text-base font-semibold text-[#F5F7FF]">
                Pagrindiniai sprendimai
              </h4>
              <ul className="space-y-2.5 rounded-xl bg-[#171C2A] border border-white/8 p-4">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#D6DDF0]">
                    <Check className="w-4 h-4 text-[#5B8CFF] shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/8">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/14 text-sm font-medium text-[#F5F7FF] hover:bg-white/5 transition-colors whitespace-nowrap"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                Atidaryti svetainę
              </a>
            ) : (
              <span className="text-xs text-[#8A94AA]">
                {project.statusLabel}
              </span>
            )}

            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestSimilar(project.title);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#5B8CFF] hover:bg-[#497CF5] text-sm font-semibold text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              Gauti pasiūlymą panašiai svetainei
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

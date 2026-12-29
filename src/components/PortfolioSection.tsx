import { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import {
  portfolioProjects,
  projectCategories,
  type PortfolioProject,
  type ProjectCategoryKey,
} from '../data/projects';
import { DesktopFramePreview, PhoneFramePreview } from './ProjectMockupPreview';
import { ProjectModal } from './ProjectModal';
import { Reveal } from './Reveal';

interface PortfolioSectionProps {
  onSelectForHero: (projectId: string) => void;
  onRequestSimilar: (projectTitle: string) => void;
}

export function PortfolioSection({ onSelectForHero, onRequestSimilar }: PortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'visi' | ProjectCategoryKey>('visi');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'visi') return portfolioProjects;
    return portfolioProjects.filter((p) => p.categoryKey === activeFilter);
  }, [activeFilter]);

  const handleOpenProject = (project: PortfolioProject) => {
    setSelectedProject(project);
    onSelectForHero(project.id);
  };

  return (
    <section id="darbai" className="py-20 sm:py-28 border-t border-white/8 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium tracking-wide text-[#5B8CFF]">
                Darbų portfolio
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F5F7FF] tracking-tight">
                Mūsų projektai
              </h2>
              <p className="text-[15px] sm:text-base text-[#AAB3C5] leading-relaxed">
                Individualūs dizaino ir programavimo sprendimai skirtingiems verslams.
              </p>
            </div>

            {/* Category filters */}
            <div
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#111521] border border-white/8 self-start lg:self-auto"
              role="tablist"
              aria-label="Projektų kategorijos"
            >
              {projectCategories.map((cat) => {
                const isActive = activeFilter === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(cat.key)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#1D2436] text-[#F5F7FF]'
                        : 'text-[#AAB3C5] hover:text-[#F5F7FF]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Balanced 2-column gallery showcasing all projects */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {filteredProjects.map((project, idx) => (
            <Reveal key={project.id} delayMs={Math.min(idx * 55, 220)}>
              <article
                onClick={() => handleOpenProject(project)}
                className="group h-full rounded-2xl bg-[#171C2A] border border-white/8 hover:border-[#5B8CFF]/40 transition-all duration-300 hover:-translate-y-1 overflow-hidden flex flex-col cursor-pointer"
              >
                {/* Device showcase stage */}
                <div className="relative p-5 sm:p-7 bg-[#0B0E16] border-b border-white/8 overflow-hidden flex items-center justify-center">
                  <div className="relative w-full max-w-xl pr-5 sm:pr-11">
                    <div className="transition-transform duration-300 ease-out group-hover:-translate-y-1">
                      <DesktopFramePreview project={project} />
                    </div>
                    <div className="absolute -bottom-2 right-0 w-[84px] sm:w-[114px] transition-transform duration-300 ease-out group-hover:-translate-y-2">
                      <PhoneFramePreview project={project} />
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-5">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#AAB3C5]">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.statusLabel}</span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F5F7FF] tracking-tight">
                      {project.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#AAB3C5] leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="pt-1 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenProject(project);
                      }}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#5B8CFF] hover:bg-[#497CF5] text-xs sm:text-sm font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Peržiūrėti projektą
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D6DDF0] hover:text-[#5B8CFF] transition-colors whitespace-nowrap shrink-0"
                      >
                        Atidaryti svetainę
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestSimilar={onRequestSimilar}
      />
    </section>
  );
}

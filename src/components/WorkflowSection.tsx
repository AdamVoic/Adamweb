import { Clock } from 'lucide-react';
import { businessConfig } from '../data/business';
import { workflowSteps } from '../data/services';
import { Reveal } from './Reveal';

export function WorkflowSection() {
  return (
    <section id="eiga" className="py-20 sm:py-28 border-t border-white/8 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <Reveal className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
            <div className="space-y-3">
              <p className="text-xs font-medium tracking-wide text-[#5B8CFF]">Darbo eiga</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F5F7FF] tracking-tight">
                Kaip vyksta svetainės kūrimas
              </h2>
              <p className="text-[15px] text-[#AAB3C5] leading-relaxed">
                Kiekvienas etapas aiškus ir suderinamas kartu – nuo pirmos idėjos iki veikiančios
                svetainės Jūsų domene.
              </p>
            </div>

            <div className="rounded-xl bg-[#171C2A] border border-white/8 p-5 space-y-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#F5F7FF]">
                <Clock className="w-4 h-4 text-[#5B8CFF]" aria-hidden="true" />
                Orientacinis terminas
              </div>
              <p className="text-sm text-[#AAB3C5] leading-relaxed">
                {businessConfig.standardTimelineNote}
              </p>
            </div>
          </Reveal>

          <div className="lg:col-span-8 relative">
            {/* Subtle vertical timeline line */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute left-5 top-8 bottom-8 w-px bg-gradient-to-b from-[#5B8CFF]/60 via-[#8B5CF6]/40 to-white/10"
            />

            <div className="space-y-4">
              {workflowSteps.map((item, idx) => (
                <Reveal key={item.step} delayMs={idx * 55}>
                  <div className="relative flex items-start gap-5 sm:gap-7 p-5 sm:p-6 rounded-2xl bg-[#171C2A] border border-white/8 hover:border-[#5B8CFF]/35 transition-colors">
                    <div className="relative z-10 w-10 h-10 rounded-full bg-[#111521] border border-[#5B8CFF]/45 flex items-center justify-center shrink-0">
                      <span className="font-mono text-xs font-semibold tabular-nums text-[#5B8CFF]">
                        {item.step}
                      </span>
                    </div>
                    <div className="space-y-1.5 pt-0.5">
                      <h3 className="font-display text-lg sm:text-xl font-semibold text-[#F5F7FF] tracking-tight">
                        {item.step}. {item.title}
                      </h3>
                      <p className="text-sm sm:text-[15px] text-[#AAB3C5] leading-relaxed max-w-2xl">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

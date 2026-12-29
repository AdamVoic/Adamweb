import { useState } from 'react';
import { Monitor, Smartphone } from 'lucide-react';
import type { PortfolioProject } from '../data/projects';

interface MockupProps {
  project: PortfolioProject;
  className?: string;
}

export function DesktopFramePreview({ project, className = '' }: MockupProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);
  const { mockup } = project;
  const isLight =
    mockup.styleVariant === 'pet-warm' ||
    mockup.styleVariant === 'atelier' ||
    mockup.styleVariant === 'zen-spa';
  const focusY = `${Math.round((project.photoFocusY ?? 0.5) * 100)}%`;
  const showFullScreenshot = Boolean(project.screenshotUrl) && !imgFailed;

  return (
    <div
      className={`rounded-xl border border-white/12 bg-[#080A10] shadow-2xl overflow-hidden ${className}`}
    >
      {/* Clean top browser bar */}
      <div className="flex items-center justify-between gap-2 px-3 py-2 border-b border-white/8 bg-[#111521]">
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="w-2 h-2 rounded-full bg-white/22" />
          <span className="w-2 h-2 rounded-full bg-white/14" />
          <span className="w-2 h-2 rounded-full bg-white/10" />
        </div>
        <div className="px-2.5 py-0.5 rounded bg-white/5 text-[10px] font-mono text-[#AAB3C5] truncate max-w-[65%]">
          {project.liveUrl
            ? project.liveUrl.replace(/^https?:\/\//, '')
            : project.title.toLowerCase()}
        </div>
        <Monitor className="w-3 h-3 text-[#77829B] shrink-0" aria-hidden="true" />
      </div>

      {/* Screen content */}
      <div className="aspect-[16/10] w-full relative overflow-hidden">
        {showFullScreenshot ? (
          <img
            src={project.screenshotUrl!}
            alt={`${project.title} kompiuterio ekrano peržiūra`}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div
            className="w-full h-full flex flex-col justify-between p-4 sm:p-5 select-none"
            style={{ backgroundColor: mockup.bg, color: mockup.ink }}
          >
            {/* Header inside mockup */}
            <div
              className="flex items-center justify-between pb-2 border-b"
              style={{ borderColor: isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)' }}
            >
              <span className="font-display font-bold text-[11px] sm:text-xs truncate">
                {project.title}
              </span>
              <div className="flex items-center gap-2.5">
                <span className="hidden sm:inline text-[9px] opacity-65">{mockup.navItems[0]}</span>
                <span className="hidden sm:inline text-[9px] opacity-65">{mockup.navItems[1]}</span>
                <span
                  className="text-[9px] font-semibold px-2 py-0.5 rounded whitespace-nowrap"
                  style={{ backgroundColor: mockup.accent, color: mockup.ctaInk ?? '#FFFFFF' }}
                >
                  Kontaktai
                </span>
              </div>
            </div>

            {/* Hero split with REAL domain photograph */}
            <div className="grid grid-cols-12 gap-3 my-auto py-2 items-center">
              <div className="col-span-6 flex flex-col gap-1.5">
                <span
                  className="text-[9px] font-medium truncate"
                  style={{ color: mockup.accent }}
                >
                  {mockup.badgeText}
                </span>
                <h4 className="font-display font-bold text-[12px] sm:text-[14px] leading-[1.18] tracking-tight">
                  {mockup.heroTitle}
                </h4>
                <p
                  className="text-[8.5px] sm:text-[9.5px] leading-snug line-clamp-2"
                  style={{ color: mockup.muted }}
                >
                  {mockup.heroSubtitle}
                </p>
                <span
                  className="mt-1 inline-flex self-start px-2.5 py-1 rounded text-[8.5px] font-semibold whitespace-nowrap"
                  style={{ backgroundColor: mockup.accent, color: mockup.ctaInk ?? '#FFFFFF' }}
                >
                  {mockup.ctaLabel}
                </span>
              </div>

              <div
                className="col-span-6 aspect-[16/10] rounded-lg overflow-hidden border relative"
                style={{ borderColor: isLight ? 'rgba(0,0,0,0.09)' : 'rgba(255,255,255,0.1)' }}
              >
                {!photoFailed ? (
                  <img
                    src={project.photoUrl}
                    alt={project.photoAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setPhotoFailed(true)}
                    style={{ objectPosition: `50% ${focusY}` }}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div
                    className="w-full h-full"
                    style={{ backgroundColor: mockup.surface }}
                  />
                )}
              </div>
            </div>

            {/* Bottom 3 service blocks */}
            <div className="grid grid-cols-3 gap-2">
              {mockup.services.map((svc, idx) => (
                <div
                  key={svc.title}
                  className="rounded-md px-2 py-1.5 border"
                  style={{
                    backgroundColor: mockup.surface,
                    borderColor: isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.07)',
                  }}
                >
                  <div
                    className="text-[7.5px] font-mono tabular-nums"
                    style={{ color: mockup.accent }}
                  >
                    0{idx + 1}
                  </div>
                  <div className="text-[8.5px] font-semibold leading-tight truncate">
                    {svc.title}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function PhoneFramePreview({ project, className = '' }: MockupProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);
  const { mockup } = project;
  const isLight =
    mockup.styleVariant === 'pet-warm' ||
    mockup.styleVariant === 'atelier' ||
    mockup.styleVariant === 'zen-spa';
  const focusY = `${Math.round((project.photoFocusY ?? 0.5) * 100)}%`;
  const showFullScreenshot = Boolean(project.mobileScreenshotUrl) && !imgFailed;

  return (
    <div
      className={`rounded-[22px] border-[3px] border-[#262C3D] bg-[#080A10] shadow-2xl overflow-hidden ${className}`}
    >
      <div className="aspect-[9/19] w-full relative overflow-hidden">
        {showFullScreenshot ? (
          <img
            src={project.mobileScreenshotUrl!}
            alt={`${project.title} mobilioji ekrano peržiūra`}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div
            className="w-full h-full flex flex-col justify-between p-2.5 select-none"
            style={{ backgroundColor: mockup.bg, color: mockup.ink }}
          >
            <div>
              <div
                className="w-10 h-1.5 rounded-full mx-auto mb-2"
                style={{ backgroundColor: isLight ? '#DDD5CA' : '#04060A' }}
              />
              <div
                className="flex items-center justify-between pb-1.5 mb-2 border-b"
                style={{ borderColor: isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)' }}
              >
                <span className="font-display font-bold text-[7.5px] truncate">
                  {project.shortTitle}
                </span>
                <Smartphone className="w-2.5 h-2.5 opacity-60 shrink-0" aria-hidden="true" />
              </div>

              <div className="aspect-[16/10] w-full rounded-md overflow-hidden mb-2">
                {!photoFailed ? (
                  <img
                    src={project.photoUrl}
                    alt={project.photoAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setPhotoFailed(true)}
                    style={{ objectPosition: `50% ${focusY}` }}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full" style={{ backgroundColor: mockup.surface }} />
                )}
              </div>

              <div className="space-y-1">
                <div className="font-display font-bold text-[9px] leading-[1.15] line-clamp-2">
                  {mockup.heroTitle}
                </div>
                <div
                  className="mt-1 py-1 rounded text-center text-[6.5px] font-semibold"
                  style={{ backgroundColor: mockup.accent, color: mockup.ctaInk ?? '#FFFFFF' }}
                >
                  {mockup.ctaLabel}
                </div>
              </div>
            </div>

            <div className="space-y-1 mt-1.5">
              {mockup.services.slice(0, 2).map((svc, idx) => (
                <div
                  key={svc.title}
                  className="rounded px-1.5 py-1 border"
                  style={{
                    backgroundColor: mockup.surface,
                    borderColor: isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.06)',
                  }}
                >
                  <div className="text-[6px] font-mono" style={{ color: mockup.accent }}>
                    0{idx + 1}
                  </div>
                  <div className="text-[6.5px] font-semibold truncate">{svc.title}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

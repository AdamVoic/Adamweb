import type { PortfolioProject } from '../data/projects';

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
  focusY = 0.5,
) {
  const imgRatio = img.width / img.height;
  const boxRatio = w / h;
  let sx = 0;
  let sy = 0;
  let sw = img.width;
  let sh = img.height;
  if (imgRatio > boxRatio) {
    sw = img.height * boxRatio;
    sx = (img.width - sw) / 2;
  } else {
    sh = img.width / boxRatio;
    sy = Math.max(0, Math.min(img.height - sh, (img.height - sh) * focusY));
  }
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

export function renderDesktopProjectCanvas(
  project: PortfolioProject,
  width = 1024,
  height = 640,
  photoImg?: HTMLImageElement | null,
  targetCanvas?: HTMLCanvasElement,
): HTMLCanvasElement {
  const canvas = targetCanvas ?? document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const scaleX = width / 1024;
  const scaleY = height / 640;
  ctx.save();
  ctx.scale(scaleX, scaleY);

  const W = 1024;
  const H = 640;
  const { mockup } = project;
  const isLight =
    mockup.styleVariant === 'pet-warm' ||
    mockup.styleVariant === 'atelier' ||
    mockup.styleVariant === 'zen-spa';

  ctx.fillStyle = mockup.bg;
  ctx.fillRect(0, 0, W, H);

  const glow = ctx.createRadialGradient(W * 0.78, H * 0.22, 10, W * 0.78, H * 0.22, W * 0.55);
  glow.addColorStop(0, mockup.accentSoft);
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Top browser chrome
  ctx.fillStyle = isLight ? '#EFEBE4' : '#0B0E14';
  ctx.fillRect(0, 0, W, 40);
  ctx.fillStyle = isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)';
  ctx.fillRect(0, 39, W, 1);

  const dotColor = isLight ? '#D4CEC6' : '#3B4254';
  [24, 42, 60].forEach((dx) => {
    ctx.beginPath();
    ctx.arc(dx, 20, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = dotColor;
    ctx.fill();
  });

  drawRoundedRect(ctx, W * 0.3, 9, W * 0.4, 22, 6);
  ctx.fillStyle = isLight ? 'rgba(255,255,255,0.82)' : 'rgba(255,255,255,0.05)';
  ctx.fill();
  ctx.font = '500 12px "DM Sans", sans-serif';
  ctx.fillStyle = mockup.muted;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(
    project.liveUrl ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '') : project.title.toLowerCase(),
    W / 2,
    20,
  );

  // Navigation bar
  ctx.textAlign = 'left';
  ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = mockup.ink;
  ctx.fillText(project.title, 58, 86);

  ctx.font = '500 14px "DM Sans", sans-serif';
  ctx.fillStyle = mockup.muted;
  let navX = 560;
  mockup.navItems.forEach((item) => {
    ctx.fillText(item, navX, 86);
    navX += ctx.measureText(item).width + 32;
  });

  drawRoundedRect(ctx, W - 174, 67, 116, 36, 8);
  ctx.fillStyle = mockup.accent;
  ctx.fill();
  ctx.fillStyle = mockup.ctaInk ?? '#FFFFFF';
  ctx.font = '600 13px "DM Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Kontaktai', W - 116, 85);

  ctx.fillStyle = isLight ? 'rgba(0,0,0,0.07)' : 'rgba(255,255,255,0.07)';
  ctx.fillRect(58, 120, W - 116, 1);

  // Left hero text
  ctx.textAlign = 'left';
  ctx.font = '600 13px "DM Sans", sans-serif';
  ctx.fillStyle = mockup.accent;
  ctx.fillText(mockup.badgeText, 58, 174);

  ctx.font = '700 38px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = mockup.ink;
  const titleLines = wrapTextLines(ctx, mockup.heroTitle, 440);
  titleLines.slice(0, 3).forEach((line, i) => {
    ctx.fillText(line, 58, 222 + i * 46);
  });

  const subtitleY = 222 + Math.min(titleLines.length, 3) * 46 + 14;
  ctx.font = '400 17px "DM Sans", sans-serif';
  ctx.fillStyle = mockup.muted;
  const subLines = wrapTextLines(ctx, mockup.heroSubtitle, 430);
  subLines.slice(0, 2).forEach((line, i) => {
    ctx.fillText(line, 58, subtitleY + i * 26);
  });

  const btnY = subtitleY + Math.min(subLines.length, 2) * 26 + 26;
  drawRoundedRect(ctx, 58, btnY, 218, 46, 10);
  ctx.fillStyle = mockup.accent;
  ctx.fill();
  ctx.fillStyle = mockup.ctaInk ?? '#FFFFFF';
  ctx.font = '600 15px "DM Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(mockup.ctaLabel, 167, btnY + 23);

  // Right hero REAL photo frame
  const px = 528;
  const py = 158;
  const pw = 438;
  const ph = 274;
  ctx.save();
  drawRoundedRect(ctx, px, py, pw, ph, 16);
  ctx.clip();
  ctx.fillStyle = mockup.surface;
  ctx.fillRect(px, py, pw, ph);
  if (photoImg && photoImg.complete && photoImg.naturalWidth > 0) {
    drawCoverImage(ctx, photoImg, px, py, pw, ph, project.photoFocusY ?? 0.5);
  } else {
    const grad = ctx.createLinearGradient(px, py, px + pw, py + ph);
    grad.addColorStop(0, mockup.surface);
    grad.addColorStop(1, mockup.accentSoft);
    ctx.fillStyle = grad;
    ctx.fillRect(px, py, pw, ph);
  }
  ctx.restore();

  drawRoundedRect(ctx, px, py, pw, ph, 16);
  ctx.strokeStyle = isLight ? 'rgba(0,0,0,0.09)' : 'rgba(255,255,255,0.1)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Bottom 3 service cards
  const cardY = 472;
  const cardW = 289;
  const cardH = 118;
  const gap = 20;
  mockup.services.forEach((service, idx) => {
    const cx = 58 + idx * (cardW + gap);
    drawRoundedRect(ctx, cx, cardY, cardW, cardH, 12);
    ctx.fillStyle = mockup.surface;
    ctx.fill();
    ctx.strokeStyle = isLight ? 'rgba(0,0,0,0.07)' : 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.font = '500 12px "IBM Plex Mono", monospace';
    ctx.fillStyle = mockup.accent;
    ctx.fillText(`0${idx + 1}`, cx + 20, cardY + 28);

    ctx.font = '600 16px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = mockup.ink;
    ctx.fillText(service.title, cx + 20, cardY + 60);

    ctx.font = '400 13px "DM Sans", sans-serif';
    ctx.fillStyle = mockup.muted;
    ctx.fillText(service.detail, cx + 20, cardY + 88);
  });

  ctx.restore();
  return canvas;
}

export function renderMobileProjectCanvas(
  project: PortfolioProject,
  width = 360,
  height = 740,
  photoImg?: HTMLImageElement | null,
  targetCanvas?: HTMLCanvasElement,
): HTMLCanvasElement {
  const canvas = targetCanvas ?? document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const scaleX = width / 360;
  const scaleY = height / 740;
  ctx.save();
  ctx.scale(scaleX, scaleY);

  const W = 360;
  const H = 740;
  const { mockup } = project;
  const isLight =
    mockup.styleVariant === 'pet-warm' ||
    mockup.styleVariant === 'atelier' ||
    mockup.styleVariant === 'zen-spa';

  ctx.fillStyle = mockup.bg;
  ctx.fillRect(0, 0, W, H);

  drawRoundedRect(ctx, W / 2 - 42, 14, 84, 16, 8);
  ctx.fillStyle = isLight ? '#DDD5CA' : '#05070A';
  ctx.fill();

  ctx.textAlign = 'left';
  ctx.font = '700 16px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = mockup.ink;
  ctx.fillText(project.shortTitle, 24, 64);

  ctx.fillStyle = mockup.ink;
  ctx.fillRect(W - 48, 56, 24, 2);
  ctx.fillRect(W - 48, 63, 24, 2);
  ctx.fillRect(W - 40, 70, 16, 2);

  ctx.fillStyle = isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)';
  ctx.fillRect(24, 88, W - 48, 1);

  // Mobile photo preview
  ctx.save();
  drawRoundedRect(ctx, 24, 108, W - 48, 190, 14);
  ctx.clip();
  ctx.fillStyle = mockup.surface;
  ctx.fillRect(24, 108, W - 48, 190);
  if (photoImg && photoImg.complete && photoImg.naturalWidth > 0) {
    drawCoverImage(ctx, photoImg, 24, 108, W - 48, 190, project.photoFocusY ?? 0.5);
  }
  ctx.restore();

  ctx.font = '600 12px "DM Sans", sans-serif';
  ctx.fillStyle = mockup.accent;
  ctx.fillText(mockup.badgeText, 24, 326);

  ctx.font = '700 25px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = mockup.ink;
  const lines = wrapTextLines(ctx, mockup.heroTitle, W - 48);
  lines.slice(0, 3).forEach((l, i) => {
    ctx.fillText(l, 24, 360 + i * 31);
  });

  const btnY = 360 + Math.min(lines.length, 3) * 31 + 14;
  drawRoundedRect(ctx, 24, btnY, W - 48, 46, 10);
  ctx.fillStyle = mockup.accent;
  ctx.fill();
  ctx.fillStyle = mockup.ctaInk ?? '#FFFFFF';
  ctx.font = '600 14px "DM Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(mockup.ctaLabel, W / 2, btnY + 23);

  let cardY = btnY + 66;
  mockup.services.slice(0, 2).forEach((svc, idx) => {
    drawRoundedRect(ctx, 24, cardY, W - 48, 76, 12);
    ctx.fillStyle = mockup.surface;
    ctx.fill();
    ctx.strokeStyle = isLight ? 'rgba(0,0,0,0.07)' : 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.font = '500 11px "IBM Plex Mono", monospace';
    ctx.fillStyle = mockup.accent;
    ctx.fillText(`0${idx + 1}`, 40, cardY + 22);

    ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = mockup.ink;
    ctx.fillText(svc.title, 40, cardY + 44);

    ctx.font = '400 12px "DM Sans", sans-serif';
    ctx.fillStyle = mockup.muted;
    ctx.fillText(svc.detail, 40, cardY + 62);
    cardY += 88;
  });

  ctx.textAlign = 'center';
  ctx.font = '500 11px "IBM Plex Mono", monospace';
  ctx.fillStyle = mockup.muted;
  ctx.fillText(mockup.hoursLabel, W / 2, H - 24);

  ctx.restore();
  return canvas;
}

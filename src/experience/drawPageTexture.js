const W = 1024;
const H = 1448; // ~comic cover ratio

const PAPER = '#F3EEE4';
const INK = '#0A0A0A';
const RED = '#E10600';
const BLUE = '#1A3A8F';
const YELLOW = '#F5C518';
/* Homoarakhn lacks several glyphs (e.g. K) — Impact for readable titles */
const DISPLAY = 'Impact, Haettenschweiler, "Arial Black", sans-serif';
const UI = 'Manrope, system-ui, sans-serif';
const ROLE = '"Bebas Neue", "Arial Narrow", sans-serif';

function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 8) {
  const words = String(text || '').split(/\s+/);
  let line = '';
  let lines = 0;
  for (let n = 0; n < words.length; n++) {
    const test = line ? `${line} ${words[n]}` : words[n];
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, y);
      line = words[n];
      y += lineHeight;
      lines += 1;
      if (lines >= maxLines) {
        ctx.fillText(`${line}…`, x, y);
        return y + lineHeight;
      }
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, y);
  return y + lineHeight;
}

function paintHalftone(ctx) {
  ctx.save();
  ctx.globalAlpha = 0.12;
  ctx.fillStyle = BLUE;
  const step = 10;
  for (let y = 0; y < H; y += step) {
    for (let x = 0; x < W; x += step) {
      if ((x / step + y / step) % 2 === 0) {
        ctx.beginPath();
        ctx.arc(x + 2, y + 2, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  ctx.restore();
}

function frame(ctx) {
  ctx.strokeStyle = INK;
  ctx.lineWidth = 18;
  ctx.strokeRect(24, 24, W - 48, H - 48);
  ctx.lineWidth = 4;
  ctx.strokeRect(40, 40, W - 80, H - 80);
}

function masthead(ctx, label) {
  ctx.fillStyle = YELLOW;
  ctx.fillRect(56, 56, W - 112, 72);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.strokeRect(56, 56, W - 112, 72);
  ctx.fillStyle = INK;
  ctx.font = `800 32px ${UI}`;
  ctx.textAlign = 'left';
  ctx.fillText(String(label || '').toUpperCase(), 76, 104);
}

/**
 * Draw a comic page into a canvas; returns HTMLCanvasElement.
 * Images should already be loaded HTMLImageElement | null.
 */
export function drawPageTexture(page, images = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, W, H);
  paintHalftone(ctx);
  frame(ctx);

  if (page.kind === 'cover') {
    masthead(ctx, page.title);
    const img = images[page.image];
    if (img) {
      const iw = W - 140;
      const ih = iw * 0.62;
      ctx.fillStyle = INK;
      ctx.fillRect(68, 168, iw + 8, ih + 8);
      ctx.drawImage(img, 70, 170, iw, ih);
    }
    ctx.fillStyle = RED;
    ctx.font = `900 72px ${DISPLAY}`;
    ctx.textAlign = 'center';
    ctx.fillText(page.headline, W / 2, img ? 980 : 520);
    ctx.fillStyle = BLUE;
    ctx.font = `700 36px ${ROLE}`;
    ctx.fillText(page.sub, W / 2, img ? 1040 : 580);
    ctx.fillStyle = INK;
    ctx.font = `600 28px ${UI}`;
    ctx.fillText(page.tag, W / 2, img ? 1100 : 640);
    ctx.fillStyle = YELLOW;
    ctx.fillRect(W / 2 - 80, H - 160, 160, 56);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.strokeRect(W / 2 - 80, H - 160, 160, 56);
    ctx.fillStyle = INK;
    ctx.font = `800 28px ${UI}`;
    ctx.fillText(page.year, W / 2, H - 122);
    return canvas;
  }

  if (page.kind === 'project') {
    masthead(ctx, page.issue);
    ctx.fillStyle = INK;
    ctx.font = `900 56px ${DISPLAY}`;
    ctx.textAlign = 'left';
    ctx.fillText(page.title.toUpperCase(), 70, 200);
    ctx.fillStyle = RED;
    ctx.font = `700 26px ${UI}`;
    ctx.fillText(page.status, 70, 250);
    const img = images[page.image];
    if (img) {
      const iw = W - 140;
      const ih = 420;
      ctx.fillStyle = INK;
      ctx.fillRect(68, 280, iw + 8, ih + 8);
      const scale = Math.max(iw / img.width, ih / img.height);
      const sw = iw / scale;
      const sh = ih / scale;
      const sx = (img.width - sw) / 2;
      const sy = (img.height - sh) / 2;
      ctx.drawImage(img, sx, sy, sw, sh, 70, 282, iw, ih);
    }
    ctx.fillStyle = INK;
    ctx.font = `600 28px ${UI}`;
    wrapText(ctx, page.subtitle, 70, 760, W - 140, 38, 2);
    ctx.font = `500 26px ${UI}`;
    wrapText(ctx, page.body, 70, 860, W - 140, 36, 5);
    ctx.fillStyle = BLUE;
    ctx.font = `700 22px ${UI}`;
    wrapText(ctx, page.stack, 70, 1180, W - 140, 30, 2);
    return canvas;
  }

  if (page.kind === 'experience') {
    masthead(ctx, page.issue);
    ctx.fillStyle = INK;
    ctx.font = `900 48px ${DISPLAY}`;
    ctx.textAlign = 'left';
    ctx.fillText(page.title.toUpperCase(), 70, 200);
    let y = 260;
    page.items.forEach((item) => {
      ctx.fillStyle = YELLOW;
      ctx.fillRect(70, y, W - 140, 140);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 4;
      ctx.strokeRect(70, y, W - 140, 140);
      ctx.fillStyle = INK;
      ctx.font = `800 32px ${UI}`;
      ctx.fillText(item.org, 90, y + 48);
      ctx.font = `600 24px ${UI}`;
      ctx.fillText(`${item.role} · ${item.track}`, 90, y + 88);
      ctx.fillStyle = RED;
      ctx.font = `700 22px ${UI}`;
      ctx.fillText(item.period, 90, y + 122);
      y += 168;
    });
    return canvas;
  }

  if (page.kind === 'approach') {
    masthead(ctx, page.issue);
    ctx.fillStyle = INK;
    ctx.font = `900 42px ${DISPLAY}`;
    ctx.textAlign = 'left';
    wrapText(ctx, page.title.toUpperCase(), 70, 190, W - 140, 48, 3);
    ctx.font = `500 24px ${UI}`;
    let y = wrapText(ctx, page.intro, 70, 320, W - 140, 34, 4);
    y += 24;
    page.items.forEach((item) => {
      ctx.fillStyle = BLUE;
      ctx.fillRect(70, y, 12, 100);
      ctx.fillStyle = INK;
      ctx.font = `800 26px ${UI}`;
      ctx.fillText(item.title, 100, y + 32);
      ctx.font = `500 22px ${UI}`;
      wrapText(ctx, item.body, 100, y + 68, W - 190, 28, 2);
      y += 130;
    });
    return canvas;
  }

  if (page.kind === 'about') {
    masthead(ctx, page.issue);
    const img = images[page.image];
    if (img) {
      ctx.fillStyle = INK;
      ctx.fillRect(68, 160, 328, 408);
      ctx.drawImage(img, 70, 162, 324, 404);
    }
    ctx.fillStyle = INK;
    ctx.font = `900 40px ${DISPLAY}`;
    ctx.textAlign = 'left';
    wrapText(ctx, page.title.toUpperCase(), 430, 220, W - 500, 46, 3);
    ctx.fillStyle = RED;
    ctx.font = `700 22px ${UI}`;
    wrapText(ctx, page.meta, 430, 360, W - 500, 30, 3);
    ctx.fillStyle = INK;
    ctx.font = `500 26px ${UI}`;
    wrapText(ctx, page.body, 70, 640, W - 140, 36, 5);
    wrapText(ctx, page.body2, 70, 920, W - 140, 36, 5);
    return canvas;
  }

  if (page.kind === 'contact') {
    masthead(ctx, page.issue);
    ctx.fillStyle = RED;
    ctx.fillRect(70, 180, W - 140, 280);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 6;
    ctx.strokeRect(70, 180, W - 140, 280);
    ctx.fillStyle = '#fff';
    ctx.font = `900 44px ${DISPLAY}`;
    ctx.textAlign = 'left';
    wrapText(ctx, page.title.toUpperCase(), 100, 260, W - 200, 50, 3);
    ctx.fillStyle = INK;
    ctx.font = `500 26px ${UI}`;
    wrapText(ctx, page.body, 70, 540, W - 140, 36, 5);
    ctx.fillStyle = YELLOW;
    ctx.fillRect(70, 780, W - 140, 80);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.strokeRect(70, 780, W - 140, 80);
    ctx.fillStyle = INK;
    ctx.font = `800 28px ${UI}`;
    ctx.fillText(page.email, 90, 832);
    ctx.font = `600 24px ${UI}`;
    ctx.fillText('GitHub · LinkedIn', 90, 940);
    return canvas;
  }

  // back
  ctx.fillStyle = RED;
  ctx.fillRect(80, 200, W - 160, H - 400);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 8;
  ctx.strokeRect(80, 200, W - 160, H - 400);
  ctx.fillStyle = YELLOW;
  ctx.font = `900 64px ${DISPLAY}`;
  ctx.textAlign = 'center';
  ctx.fillText(page.title, W / 2, H / 2 - 40);
  ctx.fillStyle = '#fff';
  ctx.font = `700 32px ${UI}`;
  ctx.fillText(page.sub, W / 2, H / 2 + 40);
  ctx.fillStyle = INK;
  ctx.font = `600 22px ${UI}`;
  ctx.fillText(page.tag, W / 2, H - 120);
  return canvas;
}

export function loadImage(src) {
  return new Promise((resolve) => {
    if (!src) {
      resolve(null);
      return;
    }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export async function buildTextures(pages) {
  try {
    await document.fonts.ready;
  } catch {
    /* ignore */
  }
  const urls = [...new Set(pages.map((p) => p.image).filter(Boolean))];
  const entries = await Promise.all(urls.map(async (url) => [url, await loadImage(url)]));
  const images = Object.fromEntries(entries);
  return pages.map((page) => {
    const canvas = drawPageTexture(page, images);
    return { page, canvas };
  });
}

// Canvas helpers shared by the Card Maker and Sticker Maker.

export const FONT_OPTIONS = [
  { id: 'fredoka', label: 'Bubbly', family: "'Fredoka', 'Nunito', sans-serif", weight: 600 },
  { id: 'nunito', label: 'Friendly', family: "'Nunito', sans-serif", weight: 800 },
  { id: 'caveat', label: 'Handwritten', family: "'Caveat', cursive", weight: 700 },
  { id: 'pacifico', label: 'Fancy', family: "'Pacifico', cursive", weight: 400 },
  { id: 'mono', label: 'Typewriter', family: "'Space Mono', monospace", weight: 700 },
];

export const getFont = (id) => FONT_OPTIONS.find((f) => f.id === id) || FONT_OPTIONS[0];

export const EMOJI_FONT = "'Apple Color Emoji', 'Segoe UI Emoji', 'Noto Color Emoji', 'Segoe UI Symbol', sans-serif";

// Make sure the web fonts are actually ready before drawing (canvas won't wait).
export const ensureFonts = async () => {
  if (!document.fonts) return;
  await Promise.all(
    FONT_OPTIONS.map((f) => document.fonts.load(`${f.weight} 40px ${f.family}`).catch(() => null)),
  );
};

export const wrapText = (ctx, text, maxWidth) => {
  const paragraphs = String(text).split('\n');
  const lines = [];
  paragraphs.forEach((p) => {
    const words = p.split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      lines.push('');
      return;
    }
    let line = '';
    words.forEach((word) => {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = word;
      } else {
        line = test;
      }
    });
    lines.push(line);
  });
  return lines;
};

// Shrink font size until text fits within maxLines at maxWidth.
export const fitText = (ctx, text, { family, weight, maxSize, minSize, maxWidth, maxLines }) => {
  let size = maxSize;
  let lines = [];
  while (size >= minSize) {
    ctx.font = `${weight} ${size}px ${family}`;
    lines = wrapText(ctx, text, maxWidth);
    if (lines.length <= maxLines) break;
    size -= 2;
  }
  return { size, lines: lines.slice(0, maxLines) };
};

export const roundRect = (ctx, x, y, w, h, r) => {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
};

export const starPath = (ctx, cx, cy, outer, inner, points = 5, rotation = -Math.PI / 2) => {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = rotation + (i * Math.PI) / points;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
};

export const heartPath = (ctx, cx, cy, size) => {
  const s = size / 2;
  ctx.beginPath();
  ctx.moveTo(cx, cy + s * 0.9);
  ctx.bezierCurveTo(cx - s * 1.6, cy - s * 0.1, cx - s * 0.7, cy - s * 1.35, cx, cy - s * 0.45);
  ctx.bezierCurveTo(cx + s * 0.7, cy - s * 1.35, cx + s * 1.6, cy - s * 0.1, cx, cy + s * 0.9);
  ctx.closePath();
};

export const scallopPath = (ctx, cx, cy, r, bumps = 14) => {
  ctx.beginPath();
  for (let i = 0; i <= 360; i += 2) {
    const a = (i * Math.PI) / 180;
    const rr = r * (0.92 + 0.08 * Math.cos(a * bumps));
    const x = cx + Math.cos(a) * rr;
    const y = cy + Math.sin(a) * rr;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
};

// Deterministic pseudo-random generator so previews don't jitter while typing.
export const seeded = (seed) => {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
};

export const downloadCanvas = (canvas, filename) =>
  new Promise((resolve, reject) => {
    const finish = (url, revoke) => {
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      if (revoke) setTimeout(() => URL.revokeObjectURL(url), 1500);
      resolve();
    };
    try {
      if (canvas.toBlob) {
        canvas.toBlob((blob) => {
          if (!blob) return reject(new Error('Export failed'));
          finish(URL.createObjectURL(blob), true);
        }, 'image/png');
      } else {
        finish(canvas.toDataURL('image/png'), false);
      }
    } catch (e) {
      reject(e);
    }
  });

export const slugify = (s) =>
  String(s || 'oopsie')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 40) || 'oopsie';

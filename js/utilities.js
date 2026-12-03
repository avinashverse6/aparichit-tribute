/**
 * utilities.js
 * Shared helpers: Case IDs, Web Audio (optional, OFF by default),
 * 1080x1350 PNG Decree Canvas exporter, and secure Optional AI Proxy Hook.
 */

export function generateCaseId() {
  const year = new Date().getFullYear();
  const num = Math.floor(1000 + Math.random() * 9000);
  return `GP-${year}-${num}`;
}

export function formatDateLocalized(isoString, lang) {
  const date = isoString ? new Date(isoString) : new Date();
  const localeMap = { hi: 'hi-IN', hinglish: 'en-IN', en: 'en-IN' };
  try {
    return new Intl.DateTimeFormat(localeMap[lang] || 'en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  } catch {
    return date.toISOString().slice(0, 16).replace('T', ' ');
  }
}

export function truncate(str, maxLen = 110) {
  if (!str) return '';
  return str.length > maxLen ? str.slice(0, maxLen - 1).trimEnd() + '…' : str;
}

/**
 * Optional Web Audio Engine — strictly OFF by default.
 * Respects user toggle and browser autoplay policy.
 */
export class CourtAudio {
  constructor() {
    this.enabled = false;
    this.ctx = null;
  }

  toggle() {
    this.enabled = !this.enabled;
    if (this.enabled) {
      this._ensureContext();
      this.playTick();
    }
    return this.enabled;
  }

  _ensureContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  playTick() {
    if (!this.enabled) return;
    this._ensureContext();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.08);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.09);
  }

  playVerdictSeal() {
    if (!this.enabled) return;
    this._ensureContext();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    // Deep bell + low gavel thud
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(118, now);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.55);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.65);
  }
}

/**
 * Word-wrap helper for HTML5 Canvas (supports Latin + Devanagari safely).
 */
function wrapCanvasText(ctx, text, maxWidth) {
  const words = String(text || '').split(/\s+/);
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/**
 * Renders a 1080x1350 archival PNG Decree and triggers download.
 */
export function exportDecreeAsPng(record, labels) {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');

  // Obsidian background
  ctx.fillStyle = '#090807';
  ctx.fillRect(0, 0, 1080, 1350);

  // Inner charcoal sheet
  ctx.fillStyle = '#12100E';
  ctx.fillRect(42, 42, 996, 1266);

  // Double antique-gold borders
  ctx.strokeStyle = 'rgba(184, 149, 82, 0.55)';
  ctx.lineWidth = 2;
  ctx.strokeRect(42, 42, 996, 1266);
  ctx.strokeStyle = 'rgba(184, 149, 82, 0.22)';
  ctx.lineWidth = 1;
  ctx.strokeRect(56, 56, 968, 1238);

  // Top burgundy accent bar
  ctx.fillStyle = '#4A1219';
  ctx.fillRect(56, 56, 968, 10);

  let y = 122;

  // Header
  ctx.fillStyle = '#B89552';
  ctx.font = '600 28px "Cinzel", "Noto Serif Devanagari", Georgia, serif';
  ctx.fillText(labels.courtHeader, 90, y);

  y += 34;
  ctx.fillStyle = '#A69C8E';
  ctx.font = '400 20px "JetBrains Mono", monospace';
  ctx.fillText(`${record.caseId}  •  ${formatDateLocalized(record.timestamp, record.lang)}`, 90, y);

  // Crimson Circular Seal (top-right)
  ctx.save();
  ctx.translate(915, 148);
  ctx.rotate(-0.18);
  ctx.strokeStyle = 'rgba(185, 28, 28, 0.88)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, 0, 62, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(0, 0, 52, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = 'rgba(220, 38, 38, 0.92)';
  ctx.textAlign = 'center';
  ctx.font = '600 15px "JetBrains Mono", "Noto Sans Devanagari", sans-serif';
  ctx.fillText(labels.sealLine1, 0, -6);
  ctx.fillText(labels.sealLine2, 0, 16);
  ctx.restore();

  // Divider
  y += 36;
  ctx.strokeStyle = 'rgba(184, 149, 82, 0.28)';
  ctx.beginPath();
  ctx.moveTo(90, y);
  ctx.lineTo(990, y);
  ctx.stroke();

  // Accused & Category
  y += 42;
  ctx.fillStyle = '#B89552';
  ctx.font = '500 17px "JetBrains Mono", "Noto Sans Devanagari", sans-serif';
  ctx.fillText(labels.accusedLabel.toUpperCase(), 90, y);
  ctx.fillText(labels.categoryLabel.toUpperCase(), 540, y);

  y += 30;
  ctx.fillStyle = '#E6DFD3';
  ctx.font = '500 23px "Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif';
  ctx.fillText(truncate(record.verdict.accusedDisplay, 32), 90, y);
  ctx.fillText(truncate(record.verdict.primaryCategoryDisplay, 32), 540, y);

  // Complaint Quote
  y += 44;
  ctx.fillStyle = 'rgba(255,255,255,0.03)';
  const quoteLines = wrapCanvasText(ctx, `“${truncate(record.complaint, 210)}”`, 860).slice(0, 3);
  const qBoxH = quoteLines.length * 32 + 34;
  ctx.fillRect(90, y, 900, qBoxH);
  ctx.fillStyle = '#B89552';
  ctx.fillRect(90, y, 4, qBoxH);
  ctx.fillStyle = '#E6DFD3';
  ctx.font = 'italic 22px "Cormorant Garamond", "Noto Serif Devanagari", Georgia, serif';
  quoteLines.forEach((line, idx) => {
    ctx.fillText(line, 114, y + 34 + idx * 32);
  });
  y += qBoxH + 34;

  // Naraka Band
  ctx.fillStyle = 'rgba(74, 18, 25, 0.42)';
  ctx.fillRect(90, y, 900, 126);
  ctx.strokeStyle = 'rgba(185, 28, 28, 0.5)';
  ctx.strokeRect(90, y, 900, 126);
  ctx.fillStyle = '#B89552';
  ctx.font = '500 16px "JetBrains Mono", "Noto Sans Devanagari", sans-serif';
  ctx.fillText(labels.narakaLabel.toUpperCase(), 116, y + 34);
  ctx.fillStyle = '#E6DFD3';
  ctx.font = '600 34px "Cinzel", "Noto Serif Devanagari", Georgia, serif';
  ctx.fillText(truncate(record.verdict.narakaTitle, 44), 116, y + 76);
  ctx.fillStyle = '#A69C8E';
  ctx.font = '400 20px "Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif';
  ctx.fillText(truncate(record.verdict.narakaSubtitle, 64), 116, y + 108);
  y += 162;

  // Key Verdict Sections (Interpretation, Moral Reflection, Final Judgment)
  const sectionsToDraw = [
    record.verdict.sections[1], // Interpretation
    record.verdict.sections[4], // Mythological/Moral reflection
    record.verdict.sections[6]  // Final judgment
  ].filter(Boolean);

  for (const sec of sectionsToDraw) {
    if (y > 1160) break;
    ctx.fillStyle = '#B89552';
    ctx.font = '500 17px "JetBrains Mono", "Noto Sans Devanagari", sans-serif';
    ctx.fillText(sec.heading.toUpperCase(), 90, y);
    y += 28;
    ctx.fillStyle = '#E6DFD3';
    ctx.font = '400 21px "Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif';
    const lines = wrapCanvasText(ctx, sec.body, 900).slice(0, 4);
    for (const ln of lines) {
      ctx.fillText(ln, 90, y);
      y += 30;
    }
    y += 18;
  }

  // Footer Disclaimer
  ctx.strokeStyle = 'rgba(184, 149, 82, 0.25)';
  ctx.beginPath();
  ctx.moveTo(90, 1236);
  ctx.lineTo(990, 1236);
  ctx.stroke();

  ctx.fillStyle = '#736B60';
  ctx.font = '400 16px "JetBrains Mono", "Noto Sans Devanagari", sans-serif';
  ctx.fillText(truncate(labels.footerNote, 84), 90, 1272);

  const link = document.createElement('a');
  link.download = `GarudaPuranam-${record.caseId}.png`;
  link.href = canvas.toDataURL('image/png');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Optional Future AI Integration Adapter (Disabled by default).
 * SECURITY: Never embed private API keys in client-side JS.
 * To enable in the future, configure a user-owned serverless proxy endpoint.
 */
export const OptionalAIAdapter = {
  endpoint: null, // e.g., "https://your-secure-proxy.example.com/api/analyze"
  isConfigured() {
    return Boolean(this.endpoint);
  },
  async enhanceAnalysis(payload) {
    if (!this.endpoint) return null;
    try {
      const res = await fetch(this.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) return null;
      return await res.json();
    } catch {
      return null; // Graceful fallback to offline engine
    }
  }
};

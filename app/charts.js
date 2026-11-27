// Grafik kanvas vanilla: donut per kategori dan batang tren bulanan.
// Tidak ada pustaka grafik — digambar langsung dengan Canvas 2D.

export function drawDonut(canvas, slices, centerLabel, centerValue) {
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, w, h);

  const total = slices.reduce((s, x) => s + x.value, 0);
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) / 2 - 10;
  const inner = r * 0.62;

  if (total <= 0) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = '#e8e4da';
    ctx.fill();
  } else {
    let start = -Math.PI / 2;
    for (const s of slices) {
      if (s.value <= 0) continue;
      const sweep = (s.value / total) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, start, start + sweep);
      ctx.closePath();
      ctx.fillStyle = s.color;
      ctx.fill();
      start += sweep;
    }
  }
  // Lubang tengah.
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fillStyle = '#fffdf8';
  ctx.fill();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#6b6257';
  ctx.font = '12px system-ui, sans-serif';
  ctx.fillText(centerLabel, cx, cy - 4);
  ctx.fillStyle = '#1f2a24';
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.fillText(centerValue, cx, cy + 16);
}

export function drawBars(canvas, bars, opts = {}) {
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, w, h);

  const max = Math.max(...bars.map((b) => b.value), 1);
  const padL = 8;
  const padB = 34;
  const padT = 12;
  const chartH = h - padB - padT;
  const slot = (w - padL * 2) / bars.length;
  const barW = Math.min(56, slot * 0.55);

  ctx.font = '12px system-ui, sans-serif';
  ctx.textAlign = 'center';
  for (const [i, b] of bars.entries()) {
    const x = padL + slot * i + slot / 2;
    const bh = Math.max(3, (b.value / max) * chartH);
    const y = padT + chartH - bh;
    ctx.fillStyle = b.color || '#2e7d5b';
    ctx.beginPath();
    ctx.roundRect(x - barW / 2, y, barW, bh, 5);
    ctx.fill();
    ctx.fillStyle = '#1f2a24';
    ctx.fillText(b.label, x, h - 18);
    ctx.fillStyle = '#6b6257';
    ctx.fillText(b.short, x, h - 4);
  }
}

export function drawLine(canvas, points, color = '#2e7d5b') {
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, w, h);

  const max = Math.max(...points.map((p) => p.value), 1);
  const min = Math.min(...points.map((p) => p.value), 0);
  const padL = 10;
  const padR = 10;
  const padT = 16;
  const padB = 30;
  const span = max - min || 1;
  const xAt = (i) => padL + (i * (w - padL - padR)) / Math.max(points.length - 1, 1);
  const yAt = (v) => padT + ((max - v) / span) * (h - padT - padB);

  ctx.beginPath();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  points.forEach((p, i) => {
    if (i === 0) ctx.moveTo(xAt(i), yAt(p.value));
    else ctx.lineTo(xAt(i), yAt(p.value));
  });
  ctx.stroke();

  ctx.font = '12px system-ui, sans-serif';
  ctx.textAlign = 'center';
  points.forEach((p, i) => {
    ctx.beginPath();
    ctx.arc(xAt(i), yAt(p.value), 4.5, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.fillStyle = '#1f2a24';
    ctx.fillText(p.short, xAt(i), yAt(p.value) - 10);
    ctx.fillStyle = '#6b6257';
    ctx.fillText(p.label, xAt(i), h - 8);
  });
}

import { useEffect, useRef } from 'react';
import dots from '../data/landDots.json';

// Animated dotted earth drawn on a canvas (orthographic projection).
// Land dots are cyan; Tanzania is highlighted in MicepDev orange.
// The view sways gently around Africa so Tanzania stays in sight.

const RAD = Math.PI / 180;
const FOCUS_LAT = -6; // Tanzania
const BASE_LON = 26;
const SWAY = 24; // degrees either side
const PERIOD = 60; // seconds per sway cycle

const PINS = [
  { id: 'tz', lat: -6.2, lon: 35.7, label: 'Tanzania', sub: 'Dar es Salaam HQ' },
];

// Decode the run-length land rows into typed arrays once.
function decode(list) {
  const n = list.length;
  const out = {
    n, sinLat: new Float32Array(n), cosLat: new Float32Array(n),
    sinLon: new Float32Array(n), cosLon: new Float32Array(n),
  };
  list.forEach(([lat, lon], i) => {
    out.sinLat[i] = Math.sin(lat * RAD);
    out.cosLat[i] = Math.cos(lat * RAD);
    out.sinLon[i] = Math.sin(lon * RAD);
    out.cosLon[i] = Math.cos(lon * RAD);
  });
  return out;
}
const landList = [];
for (const [lat, lonStep, runs] of dots.rows) {
  for (let k = 0; k < runs.length; k += 2) {
    for (let c = runs[k]; c < runs[k] + runs[k + 1]; c++) landList.push([lat, -180 + (c + 0.5) * lonStep]);
  }
}
const LAND = decode(landList);
const TZ = decode(dots.tz);

// Dots are grouped into a few brightness levels so each level is drawn
// with one fill call instead of one call per dot (much faster on phones).
const LEVELS = 10;
const buckets = Array.from({ length: LEVELS }, () => ({ xy: new Float32Array(LAND.n * 3), n: 0 }));

// Size the globe to the hero. On desktop its rim sits just under the
// description (anchorY), so the buttons rest on the globe; on phones it
// also starts under the description. It tilts so Tanzania lands in
// the lower part of the view.
function geometry(w, h, anchorY, phoneAnchorY, layout) {
  const phone = w < 640;
  if (layout === 'side') return sideGeometry(w, h, phone);
  const r = phone ? Math.max(w * 1.2, 320) : Math.max(w * 0.46, h * 0.74);
  // Phones: the earth rises from just below the middle of the hero.
  const rim = phone ? Math.max(anchorY + 18, h * 0.3) : Math.min(Math.max(anchorY + 28, h * 0.3), h * 0.75);
  const cy = rim + r;
  const target = rim + (h - rim) * (phone ? 0.5 : 0.6);
  const k = Math.min(0.99, Math.max(-0.99, (cy - target) / r));
  const viewLat = FOCUS_LAT - Math.asin(k) / RAD;
  return { r, cx: w / 2, cy, sinP: Math.sin(viewLat * RAD), cosP: Math.cos(viewLat * RAD) };
}

function project(sinLat, cosLat, lon, lon0, sinP, cosP, g) {
  const d = lon - lon0;
  const cosD = Math.cos(d);
  const depth = sinP * sinLat + cosP * cosLat * cosD;
  return {
    depth,
    x: g.cx + g.r * cosLat * Math.sin(d),
    y: g.cy - g.r * (cosP * sinLat - sinP * cosLat * cosD),
  };
}

// Inner page title bands: a large globe rising on the right, behind the text.
function sideGeometry(w, h, phone) {
  const r = phone ? Math.max(w * 0.9, h * 0.8) : Math.max(h * 1.05, w * 0.3);
  const rim = h * (phone ? 0.42 : 0.3);
  const cy = rim + r;
  const target = rim + (h - rim) * 0.55;
  const k = Math.min(0.99, Math.max(-0.99, (cy - target) / r));
  const viewLat = FOCUS_LAT - Math.asin(k) / RAD;
  return { r, cx: w * (phone ? 0.78 : 0.76), cy, sinP: Math.sin(viewLat * RAD), cosP: Math.cos(viewLat * RAD) };
}

export default function Globe({ layout = 'hero' }) {
  const canvasRef = useRef(null);
  const pinRefs = useRef({});

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, dpr = 0, raf = 0, visible = true, anchorY = 0, phoneAnchorY = 0;
    const section = canvas.closest('section');
    const anchor = section?.querySelector('[data-globe-anchor]');
    const phoneAnchor = section?.querySelector('[data-globe-anchor-phone]');
    const start = performance.now();

    function resize() {
      const rect = canvas.getBoundingClientRect();
      // Phones: 1.5x is sharp enough for small dots and halves the pixels to fill.
      const nextDpr = Math.min(window.devicePixelRatio || 1, rect.width < 640 ? 1.5 : 2);
      anchorY = anchor ? anchor.getBoundingClientRect().bottom - rect.top : rect.height * 0.45;
      phoneAnchorY = phoneAnchor ? phoneAnchor.getBoundingClientRect().bottom - rect.top : anchorY;
      // Only reset the canvas when its size really changed (resetting clears it
      // and caused flicker when the phone's address bar moved).
      if (Math.abs(rect.width - w) < 1 && Math.abs(rect.height - h) < 1 && nextDpr === dpr) return;
      dpr = nextDpr; w = rect.width; h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    let lastDraw = -1e9;
    function draw(now) {
      // Phones: draw at a steady ~30 fps. The globe moves slowly, so this looks
      // just as smooth and leaves the phone headroom for scrolling.
      if (w < 640 && !reduce && now - lastDraw < 30) {
        raf = visible ? requestAnimationFrame(draw) : 0;
        return;
      }
      lastDraw = now;
      const t = (now - start) / 1000;
      const lon0 = (BASE_LON + (reduce ? 0 : SWAY * Math.sin((t * 2 * Math.PI) / PERIOD))) * RAD;
      const g = geometry(w, h, anchorY, phoneAnchorY, layout);
      // Intro: the earth rises into place and fades in over the first 1.8 s.
      const intro = reduce ? 1 : Math.min(1, t / 1.8);
      const ease = 1 - Math.pow(1 - intro, 3);
      g.cy += (1 - ease) * h * 0.3;
      ctx.globalAlpha = ease;
      const { sinP, cosP } = g;
      ctx.clearRect(0, 0, w, h);

      // Atmosphere glow and rim lines
      const glow = ctx.createRadialGradient(g.cx, g.cy, g.r * 0.7, g.cx, g.cy, g.r * 1.12);
      glow.addColorStop(0, 'rgba(34, 211, 238, 0.07)');
      glow.addColorStop(0.85, 'rgba(34, 211, 238, 0.05)');
      glow.addColorStop(1, 'rgba(34, 211, 238, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(g.cx, g.cy, g.r * 1.12, 0, Math.PI * 2); ctx.fill();

      const disc = ctx.createRadialGradient(g.cx, g.cy - g.r * 0.6, g.r * 0.1, g.cx, g.cy, g.r);
      disc.addColorStop(0, 'rgba(8, 40, 52, 0.55)');
      disc.addColorStop(1, 'rgba(4, 16, 22, 0.9)');
      ctx.fillStyle = disc;
      ctx.beginPath(); ctx.arc(g.cx, g.cy, g.r, 0, Math.PI * 2); ctx.fill();

      ctx.lineWidth = 1;
      [[1.0, 0.35], [1.018, 0.16], [1.04, 0.08]].forEach(([k, a]) => {
        ctx.strokeStyle = `rgba(103, 232, 249, ${a})`;
        ctx.beginPath(); ctx.arc(g.cx, g.cy, g.r * k, 0, Math.PI * 2); ctx.stroke();
      });

      // Land dots, then Tanzania on top in orange
      const spacing = g.r * dots.step * RAD;
      const size = Math.max(1.4, spacing * 0.42);
      const pulse = reduce ? 1 : 0.7 + 0.3 * Math.sin(t * 2.6);
      const sinL0 = Math.sin(lon0), cosL0 = Math.cos(lon0);
      buckets.forEach((b) => { b.n = 0; });
      const tzPath = new Path2D();
      const collect = (set, tz) => {
        const { sinLat, cosLat, sinLon, cosLon } = set;
        for (let i = 0; i < set.n; i++) {
          // cos/sin of (lon - lon0) from precomputed values: no trig per dot
          const cosD = cosLon[i] * cosL0 + sinLon[i] * sinL0;
          const depth = sinP * sinLat[i] + cosP * cosLat[i] * cosD;
          if (depth <= 0.03) continue;
          const y = g.cy - g.r * (cosP * sinLat[i] - sinP * cosLat[i] * cosD);
          if (y < -4 || y > h + 4) continue;
          const sinD = sinLon[i] * cosL0 - cosLon[i] * sinL0;
          const x = g.cx + g.r * cosLat[i] * sinD;
          const s = size * (0.45 + 0.55 * depth);
          if (tz) {
            tzPath.rect(x - s * 0.6, y - s * 0.6, s * 1.2, s * 1.2);
          } else {
            const b = buckets[Math.min(LEVELS - 1, (depth * LEVELS) | 0)];
            b.xy[b.n++] = x - s / 2; b.xy[b.n++] = y - s / 2; b.xy[b.n++] = s;
          }
        }
      };
      collect(LAND, false);
      collect(TZ, true);
      buckets.forEach((b, k) => {
        if (!b.n) return;
        const d = (k + 0.5) / LEVELS;
        ctx.fillStyle = `rgba(56, 214, 240, ${0.1 + 0.75 * d * d})`;
        ctx.beginPath();
        for (let j = 0; j < b.n; j += 3) ctx.rect(b.xy[j], b.xy[j + 1], b.xy[j + 2], b.xy[j + 2]);
        ctx.fill();
      });
      ctx.fillStyle = `rgba(240, 84, 39, ${0.55 + 0.45 * pulse})`;
      ctx.fill(tzPath);

      // Pins (HTML labels follow the projected point)
      PINS.forEach((pin) => {
        const el = pinRefs.current[pin.id];
        if (!el) return;
        const p = project(Math.sin(pin.lat * RAD), Math.cos(pin.lat * RAD), pin.lon * RAD, lon0, sinP, cosP, g);
        const show = p.depth > 0.15 && p.y < h - 40;
        el.style.opacity = show ? String(ctx.globalAlpha) : '0';
        el.style.transform = `translate(${p.x}px, ${p.y}px)`;
      });

      raf = 0;
      if (!reduce && visible) raf = requestAnimationFrame(draw);
    }
    const kick = () => { if (!raf && !reduce && visible) raf = requestAnimationFrame(draw); };

    resize();
    draw(performance.now());

    const ro = new ResizeObserver(() => { resize(); if (reduce) draw(performance.now()); });
    ro.observe(canvas);
    if (anchor) ro.observe(anchor);
    if (phoneAnchor) ro.observe(phoneAnchor);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && !document.hidden;
      kick();
    });
    io.observe(canvas);
    const onVis = () => {
      visible = !document.hidden;
      kick();
    };
    document.addEventListener('visibilitychange', onVis);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [layout]);

  return (
    <div className={`globe globe--${layout}`} aria-hidden="true">
      <canvas ref={canvasRef} className="globe-canvas" />
      {PINS.map((pin) => (
        <div key={pin.id} className="globe-pin" ref={(el) => { pinRefs.current[pin.id] = el; }}>
          <span className="globe-pin-ping" />
        </div>
      ))}
    </div>
  );
}

/**
 * "Multidão" em canvas: pontos que andam devagar como pessoas vistas de cima.
 * Alguns são o público certo (rosa, com brilho). Perto do cursor, os pontos
 * acendem: a ideia de encontrar o público dentro da multidão.
 *
 * Uso: <canvas data-crowd data-density="0.00018" data-hot="0.04" data-clusters="3">
 * data-clusters > 0 agrupa parte dos pontos em núcleos (seção Diferencial).
 */
type P = { x: number; y: number; vx: number; vy: number; r: number; hot: boolean; glow: number; c: number };

const PINK = '245, 207, 249';
const HOT = '224, 33, 159';
const DIM = '253, 248, 244';

export function initCrowds() {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll<HTMLCanvasElement>('canvas[data-crowd]').forEach((cv) => {
    if (cv.dataset.ready) return;
    cv.dataset.ready = '1';
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const density = Number(cv.dataset.density ?? 0.00016);
    const hotRatio = Number(cv.dataset.hot ?? 0.04);
    const nClusters = Number(cv.dataset.clusters ?? 0);
    // data-move: as estrelas acompanham o mouse (paralaxe por profundidade) e abrem caminho para o cursor
    const move = cv.dataset.move !== undefined;
    // data-flat: pontos chapados, sem brilho (visual mais autoral)
    const flat = cv.dataset.flat !== undefined;
    const par = { x: 0, y: 0 };
    let w = 0,
      h = 0,
      dpr = 1,
      pts: P[] = [],
      centers: { x: number; y: number }[] = [];
    const mouse = { x: -9999, y: -9999 };

    const build = () => {
      const rect = cv.getBoundingClientRect();
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.max(60, Math.min(900, Math.round(w * h * density)));
      centers = Array.from({ length: nClusters }, (_, i) => ({
        x: w * (0.22 + (0.56 * i) / Math.max(1, nClusters - 1)),
        y: h * (i % 2 ? 0.36 : 0.6),
      }));
      pts = Array.from({ length: n }, (_, i) => {
        const c = nClusters ? (i % 5 === 0 ? i % nClusters : -1) : -1;
        const a = Math.random() * Math.PI * 2;
        const sp = 0.08 + Math.random() * 0.22;
        const base = c >= 0 ? centers[c] : null;
        const rr = base ? Math.sqrt(Math.random()) * Math.min(w, h) * 0.11 : 0;
        return {
          x: base ? base.x + Math.cos(a) * rr : Math.random() * w,
          y: base ? base.y + Math.sin(a) * rr : Math.random() * h,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          r: 0.8 + Math.random() * 1.3,
          hot: c >= 0 || Math.random() < hotRatio,
          glow: 0,
          c,
        };
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      if (move) {
        const tx = mouse.x > -9000 ? (mouse.x / w - 0.5) * 2 : 0;
        const ty = mouse.y > -9000 ? (mouse.y / h - 0.5) * 2 : 0;
        par.x += (tx - par.x) * 0.05;
        par.y += (ty - par.y) * 0.05;
      }
      // anéis dos núcleos
      centers.forEach((c) => {
        const R = Math.min(w, h) * 0.13;
        ctx.beginPath();
        ctx.arc(c.x, c.y, R, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${PINK}, 0.22)`;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fillStyle = `rgba(${PINK}, 0.04)`;
        ctx.fill();
      });
      for (const p of pts) {
        if (!reduce) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.c >= 0) {
            const c = centers[p.c];
            const R = Math.min(w, h) * 0.11;
            const dx = p.x - c.x,
              dy = p.y - c.y;
            if (dx * dx + dy * dy > R * R) {
              p.vx -= dx * 0.0006;
              p.vy -= dy * 0.0006;
            }
          } else {
            if (p.x < -10) p.x = w + 10;
            if (p.x > w + 10) p.x = -10;
            if (p.y < -10) p.y = h + 10;
            if (p.y > h + 10) p.y = -10;
          }
        }
        const depth = move ? p.r / 2.1 : 0;
        const px = p.x - par.x * 38 * depth,
          py = p.y - par.y * 38 * depth;
        const dx = px - mouse.x,
          dy = py - mouse.y;
        const d2 = dx * dx + dy * dy;
        const near = d2 < 120 * 120;
        if (move && !reduce && d2 < 150 * 150 && p.c < 0) {
          const d = Math.sqrt(d2) || 1;
          const f = (150 - d) / 150;
          p.x += (dx / d) * f * 2.4;
          p.y += (dy / d) * f * 2.4;
        }
        p.glow += ((near || p.hot ? 1 : 0) - p.glow) * 0.08;
        if (!flat && p.glow > 0.05) {
          ctx.beginPath();
          ctx.arc(px, py, p.r + 5 * p.glow, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${near ? HOT : PINK}, ${0.16 * p.glow})`;
          ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(px, py, p.r + p.glow * 0.8, 0, Math.PI * 2);
        ctx.fillStyle = flat
          ? p.glow > 0.5
            ? `rgba(${PINK}, 1)`
            : `rgba(${DIM}, 0.3)`
          : p.glow > 0.5
            ? `rgba(${PINK}, ${0.6 + 0.4 * p.glow})`
            : `rgba(${DIM}, 0.42)`;
        ctx.fill();
      }
    };

    let raf = 0,
      visible = false;
    const loop = () => {
      draw();
      if (visible && !reduce) raf = requestAnimationFrame(loop);
    };
    build();
    draw();
    new ResizeObserver(() => {
      build();
      draw();
    }).observe(cv);
    new IntersectionObserver(([en]) => {
      visible = en.isIntersecting && cv.offsetParent !== null;
      cancelAnimationFrame(raf);
      if (visible) loop();
    }).observe(cv);
    const host = cv.parentElement ?? cv;
    host.addEventListener('pointermove', (e) => {
      const r = cv.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    });
    host.addEventListener('pointerleave', () => {
      mouse.x = mouse.y = -9999;
    });
  });
}

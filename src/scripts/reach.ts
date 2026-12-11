/**
 * Alcance: um ponto ("sua marca") emite ondas; cada onda que passa alcança
 * parte da multidão (nem todo mundo vê na primeira vez), e o contador sobe
 * até o alcance real da campanha. Clicar no fundo emite uma onda dali.
 * Visual chapado: pontos e linhas finas, sem brilho.
 *
 * <canvas data-reach data-total="566261"> + um elemento [data-reach-count]
 * dentro da mesma seção.
 */
const PINK = '245, 207, 249';
const DIM = '253, 248, 244';
const HOT = '224, 33, 159';

type Dot = { x: number; y: number; on: boolean; t: number };
type Wave = { x: number; y: number; r: number; p: number };

export function initReach() {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;
  document.querySelectorAll<HTMLCanvasElement>('canvas[data-reach]').forEach((cv) => {
    if (cv.dataset.ready) return;
    cv.dataset.ready = '1';
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const host = cv.closest('section') ?? cv.parentElement ?? cv;
    const countEl = host.querySelector<HTMLElement>('[data-reach-count]');
    const total = Number(cv.dataset.total ?? 566261);
    const fmt = new Intl.NumberFormat('pt-BR');

    let w = 0,
      h = 0,
      dots: Dot[] = [],
      waves: Wave[] = [],
      origin = { x: 0, y: 0 },
      reached = 0,
      shown = 0,
      lastEmit = 0,
      holdUntil = 0,
      fading = 0;

    const build = () => {
      const rect = cv.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const gap = w < 700 ? 20 : 24;
      dots = [];
      for (let y = gap / 2; y < h; y += gap)
        for (let x = gap / 2; x < w; x += gap)
          dots.push({ x: x + (Math.random() - 0.5) * gap * 0.7, y: y + (Math.random() - 0.5) * gap * 0.7, on: false, t: 0 });
      origin = w >= 1000 ? { x: w * 0.76, y: h * 0.47 } : { x: w * 0.5, y: h * 0.86 };
      reached = 0;
      waves = [];
      if (reduce) {
        dots.forEach((d) => (d.on = true));
        reached = dots.length;
      }
    };

    const maxR = () => Math.hypot(w, h);
    const emit = (x: number, y: number, p: number) => waves.push({ x, y, r: 0, p });

    const reset = () => {
      dots.forEach((d) => (d.on = false));
      reached = 0;
      shown = 0;
      waves = [];
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, w, h);

      if (!reduce) {
        // ciclo: emite ondas até quase todos serem alcançados, segura, recomeça
        const frac = reached / dots.length;
        if (fading) {
          if (now > fading) {
            reset();
            fading = 0;
            lastEmit = now - 2000;
          }
        } else if (frac >= 0.985 && !holdUntil) {
          dots.forEach((d) => {
            if (!d.on) {
              d.on = true;
              d.t = now;
            }
          });
          reached = dots.length;
          holdUntil = now + 4200;
        } else if (holdUntil && now > holdUntil) {
          holdUntil = 0;
          fading = now + 900;
        } else if (!holdUntil && now - lastEmit > 2300) {
          emit(origin.x, origin.y, 0.34);
          lastEmit = now;
        }

        // ondas avançam e alcançam pontos
        const R = maxR();
        for (const wv of waves) {
          const prev = wv.r;
          wv.r += 5.2;
          for (const d of dots) {
            if (d.on) continue;
            const dist = Math.hypot(d.x - wv.x, d.y - wv.y);
            if (dist > prev && dist <= wv.r && Math.random() < wv.p) {
              d.on = true;
              d.t = now;
              reached++;
            }
          }
        }
        waves = waves.filter((wv) => wv.r < R);

        // anéis das ondas: linhas finas, somem com a distância
        for (const wv of waves) {
          const a = 0.55 * (1 - wv.r / R);
          ctx.beginPath();
          ctx.arc(wv.x, wv.y, wv.r, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${PINK}, ${a})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      }

      // pontos
      const fadeK = fading ? Math.max(0, (fading - now) / 900) : 1;
      for (const d of dots) {
        if (d.on) {
          const k = Math.min(1, (now - d.t) / 380);
          const pop = reduce ? 0 : Math.sin(k * Math.PI) * 2.2;
          ctx.fillStyle = `rgba(${PINK}, ${0.2 + 0.6 * fadeK})`;
          ctx.beginPath();
          ctx.arc(d.x, d.y, 2.1 + pop, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(${DIM}, 0.14)`;
          ctx.fillRect(d.x - 1, d.y - 1, 2, 2);
        }
      }

      // a marca: ponto de origem em magenta (cor própria, destacada da multidão)
      const pulse = reduce ? 0 : (now % 2300) / 2300;
      if (!reduce) {
        ctx.strokeStyle = `rgba(${HOT}, ${0.7 * (1 - pulse)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(origin.x, origin.y, 21 + pulse * 34, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = `rgb(${HOT})`;
      ctx.beginPath();
      ctx.arc(origin.x, origin.y, 19, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(origin.x, origin.y, 7, 0, Math.PI * 2);
      ctx.fill();
      // selo "SUA MARCA"
      ctx.font = '700 15px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const label = 'SUA MARCA';
      const tw = ctx.measureText(label).width + 34;
      const ly = origin.y + 56;
      ctx.fillStyle = `rgb(${HOT})`;
      ctx.beginPath();
      ctx.roundRect(origin.x - tw / 2, ly - 18, tw, 36, 18);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.fillText(label, origin.x, ly + 1);
      if (!reduce && fine) {
        ctx.font = '500 12px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillStyle = `rgba(${DIM}, 0.8)`;
        ctx.fillText('clique no fundo para espalhar', origin.x, ly + 38);
      }
      ctx.textBaseline = 'alphabetic';

      // contador acompanha a fração alcançada
      if (countEl) {
        const target = reached >= dots.length ? total : Math.round((reached / dots.length) * total);
        const value = fading ? Math.round(target * fadeK) : target;
        shown += (value - shown) * 0.18;
        if (Math.abs(value - shown) < 1) shown = value;
        countEl.textContent = fmt.format(Math.round(shown));
      }
    };

    let raf = 0,
      visible = false;
    const loop = (t: number) => {
      draw(t);
      if (visible && !reduce) raf = requestAnimationFrame(loop);
    };
    build();
    draw(performance.now());
    new ResizeObserver(() => {
      build();
      draw(performance.now());
    }).observe(cv);
    new IntersectionObserver(([en]) => {
      visible = en.isIntersecting && cv.offsetParent !== null;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(loop);
    }).observe(cv);

    // clique no fundo: uma onda nasce ali (amplia o alcance)
    host.addEventListener('click', (e) => {
      if (reduce || holdUntil || fading) return;
      if ((e.target as Element).closest('a, button')) return;
      const r = cv.getBoundingClientRect();
      emit(e.clientX - r.left, e.clientY - r.top, 0.6);
    });
  });
}

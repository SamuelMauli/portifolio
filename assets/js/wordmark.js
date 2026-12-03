/* Nome do rodapé em matriz de pontos.
   O texto do <p> é amostrado numa grade; cada ponto tem uma "casa" e volta a ela com mola.
   O cursor (ou o dedo) empurra os pontos num raio; os pontos deslocados acendem no acento.
   Sem JS, sem canvas ou com reduced motion o <p> continua visível (ou os pontos ficam parados). */
(() => {
    const host = document.querySelector('[data-wordmark]');
    if (!host) return;
    const text = host.querySelector('.footer__giant');
    const canvas = host.querySelector('canvas');
    const ctx = canvas && canvas.getContext('2d');
    if (!ctx || !text) return;

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const css = getComputedStyle(document.documentElement);
    const INK = css.getPropertyValue('--fg').trim() || '#eee';
    const HOT = css.getPropertyValue('--accent').trim() || '#e8b04a';

    let W = 0, H = 0, dpr = 1, gap = 6, rad = 2.3, R = 90;
    let hx, hy, px, py, vx, vy, rr, n = 0;       // Float32Array por ponto
    let mx = -1e4, my = -1e4, inside = false, raf = 0, visible = false;

    function build() {
        const box = host.getBoundingClientRect();
        if (!box.width) return;
        dpr = Math.min(2, devicePixelRatio || 1);
        W = box.width; H = box.height;
        canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);

        const cs = getComputedStyle(text);
        const fs = parseFloat(cs.fontSize);
        gap = Math.max(2.6, fs / 32);
        rad = gap * 0.47;
        R = Math.max(60, fs * 0.42);

        // amostra o texto numa tela fora da página, no mesmo tamanho da caixa
        const off = document.createElement('canvas');
        off.width = Math.ceil(W); off.height = Math.ceil(H);
        const o = off.getContext('2d', { willReadFrequently: true });
        o.font = `${cs.fontWeight} ${fs}px ${cs.fontFamily}`;
        if ('letterSpacing' in o) o.letterSpacing = cs.letterSpacing;
        o.textAlign = 'center'; o.textBaseline = 'alphabetic';
        const m = o.measureText(text.textContent);
        const asc = m.actualBoundingBoxAscent, desc = m.actualBoundingBoxDescent;
        o.fillText(text.textContent, W / 2, (H + asc - desc) / 2);
        const data = o.getImageData(0, 0, off.width, off.height).data;

        // halftone: o raio de cada ponto segue a cobertura da célula (4×4 amostras),
        // então a borda das letras afina em vez de virar escada
        const pts = [], ow = off.width, oh = off.height;
        for (let y = gap / 2; y < H; y += gap) {
            for (let x = gap / 2; x < W; x += gap) {
                let a = 0;
                for (let sy = 0; sy < 4; sy++) {
                    const yy = Math.min(oh - 1, Math.floor(y - gap / 2 + (sy + 0.5) * gap / 4));
                    for (let sx = 0; sx < 4; sx++) {
                        const xx = Math.min(ow - 1, Math.floor(x - gap / 2 + (sx + 0.5) * gap / 4));
                        a += data[(yy * ow + xx) * 4 + 3];
                    }
                }
                const cov = a / (16 * 255);
                if (cov > 0.12) pts.push(x, y, Math.sqrt(cov));
            }
        }
        n = pts.length / 3;
        hx = new Float32Array(n); hy = new Float32Array(n); rr = new Float32Array(n);
        px = new Float32Array(n); py = new Float32Array(n);
        vx = new Float32Array(n); vy = new Float32Array(n);
        for (let i = 0; i < n; i++) {
            hx[i] = px[i] = pts[3 * i];
            hy[i] = py[i] = pts[3 * i + 1];
            rr[i] = rad * pts[3 * i + 2];
        }
        host.dataset.ready = '';
        draw();
    }

    // entrada: pontos caem de cima em cascata da esquerda para a direita
    function scatter() {
        for (let i = 0; i < n; i++) {
            py[i] = hy[i] - H * (0.35 + 0.5 * (hx[i] / W)) - Math.random() * 40;
            px[i] = hx[i] + (Math.random() - 0.5) * 30;
            vx[i] = vy[i] = 0;
        }
    }

    function draw() {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, W, H);
        const T = 2 * Math.PI;
        // dois lotes: em casa (tinta) e deslocados (acento) — 2 fills por quadro
        ctx.beginPath(); ctx.fillStyle = INK;
        for (let i = 0; i < n; i++) {
            const d = Math.abs(px[i] - hx[i]) + Math.abs(py[i] - hy[i]);
            if (d < gap * 1.2) { ctx.moveTo(px[i] + rr[i], py[i]); ctx.arc(px[i], py[i], rr[i], 0, T); }
        }
        ctx.fill();
        ctx.beginPath(); ctx.fillStyle = HOT;
        for (let i = 0; i < n; i++) {
            const d = Math.abs(px[i] - hx[i]) + Math.abs(py[i] - hy[i]);
            if (d >= gap * 1.2) { ctx.moveTo(px[i] + rr[i], py[i]); ctx.arc(px[i], py[i], rr[i], 0, T); }
        }
        ctx.fill();
    }

    function step() {
        raf = 0;
        let moving = false;
        const R2 = R * R;
        for (let i = 0; i < n; i++) {
            let ax = (hx[i] - px[i]) * 0.07, ay = (hy[i] - py[i]) * 0.07;
            if (inside) {
                const dx = px[i] - mx, dy = py[i] - my, d2 = dx * dx + dy * dy;
                if (d2 < R2 && d2 > 0.01) {
                    const d = Math.sqrt(d2), f = (1 - d / R) ** 2 * 9;
                    ax += (dx / d) * f; ay += (dy / d) * f;
                }
            }
            vx[i] = (vx[i] + ax) * 0.8; vy[i] = (vy[i] + ay) * 0.8;
            px[i] += vx[i]; py[i] += vy[i];
            if (!moving && (Math.abs(vx[i]) > 0.02 || Math.abs(vy[i]) > 0.02 || Math.abs(px[i] - hx[i]) > 0.3 || Math.abs(py[i] - hy[i]) > 0.3)) moving = true;
        }
        draw();
        if ((moving || inside) && visible) raf = requestAnimationFrame(step);
    }
    const kick = () => { if (!raf && visible && !reduce) raf = requestAnimationFrame(step); };

    function point(e) {
        const r = canvas.getBoundingClientRect();
        mx = e.clientX - r.left; my = e.clientY - r.top;
        inside = mx > -R && my > -R && mx < r.width + R && my < r.height + R;
        kick();
    }
    const leave = () => { inside = false; kick(); };

    let entered = false;
    const io = new IntersectionObserver(([en]) => {
        visible = en.isIntersecting;
        if (visible && !entered && n && !reduce) { entered = true; scatter(); }
        kick();
    }, { threshold: 0.25 });

    let t = 0;
    const ro = new ResizeObserver(() => { clearTimeout(t); t = setTimeout(build, 120); });

    const start = () => {
        build();
        io.observe(host); ro.observe(host);
        if (!reduce) {
            addEventListener('pointermove', point, { passive: true });
            addEventListener('pointerdown', point, { passive: true });
            document.documentElement.addEventListener('pointerleave', leave);
            addEventListener('pointerup', (e) => { if (e.pointerType !== 'mouse') leave(); }, { passive: true });
        }
    };
    const fam = getComputedStyle(text).fontFamily.split(',')[0];
    (document.fonts ? document.fonts.load(`800 100px ${fam}`).catch(() => {}).then(() => document.fonts.ready) : Promise.resolve()).then(start);

})();

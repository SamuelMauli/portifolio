/* Samuel Mauli — portfólio (redesign 12/2026). Zero framework. */
(() => {
    'use strict';

    const $ = (s, r = document) => r.querySelector(s);
    const $$ = (s, r = document) => [...r.querySelectorAll(s)];
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
    const F = 1000 / 30; // 1 frame a 30fps

    const store = {
        get(k, s = localStorage) { try { return s.getItem(k); } catch { return null; } },
        set(k, v, s = localStorage) { try { s.setItem(k, v); } catch { /* storage bloqueado */ } }
    };

    /* ---------------- i18n ---------------- */

    const LANGS = ['pt', 'en', 'es', 'fr', 'de', 'it', 'ja', 'zh'];
    const HTML_LANG = { pt: 'pt-BR', en: 'en', es: 'es', fr: 'fr', de: 'de', it: 'it', ja: 'ja', zh: 'zh-CN' };
    const V = '20261203';
    const cvHref = (l) => `Doc/SamuelMauli_${l}.pdf?v=${V}`;
    // idioma salvo > idiomas do navegador (em ordem de preferência) > inglês
    let lang = store.get('language');
    if (!LANGS.includes(lang)) {
        const prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'];
        lang = prefs.map((x) => String(x).slice(0, 2).toLowerCase()).find((x) => LANGS.includes(x)) || 'en';
    }
    const t = (k) => (translations[lang] && translations[lang][k]) ?? translations.en[k] ?? translations.pt[k] ?? k;

    // pt/en/es vêm no i18n.js; os demais são carregados sob demanda
    const pending = {};
    function ensureLang(l) {
        if (translations[l]) return Promise.resolve();
        if (!pending[l]) pending[l] = new Promise((res, rej) => {
            const sc = document.createElement('script');
            sc.src = `assets/js/i18n/${l}.js?v=${V}`;
            sc.onload = () => (translations[l] ? res() : rej(new Error('i18n vazio: ' + l)));
            sc.onerror = () => { delete pending[l]; rej(new Error('i18n falhou: ' + l)); };
            document.head.appendChild(sc);
        });
        return pending[l];
    }

    /* troca com máquina de escrever em cascata: apaga o texto antigo e digita o novo,
       de cima para baixo, só no que está na tela; o resto troca direto. */
    const tpl = document.createElement('template');
    const plain = (html) => { tpl.innerHTML = html; return tpl.content.textContent; };
    let typeRun = 0;
    function typeSwap(items) {
        const run = ++typeRun;
        $$('.is-typing').forEach((el) => el.classList.remove('is-typing'));
        const vh = innerHeight, vis = [];
        items.forEach((it) => {
            const r = it.el.getBoundingClientRect();
            if (r.width > 0 && r.bottom > 0 && r.top < vh && vis.length < 70) { it.top = r.top; it.left = r.left; vis.push(it); }
            else it.el.innerHTML = it.html;
        });
        vis.sort((a, b) => (a.top - b.top) || (a.left - b.left));
        return new Promise((resolve) => {
            let left = vis.length;
            if (!left) return resolve();
            const finish = (it) => {
                it.el.classList.remove('is-typing');
                it.el.innerHTML = it.html;
                if (--left === 0) resolve();
            };
            vis.forEach((it, i) => {
                const from = it.el.textContent, to = plain(it.html);
                const delFr = Math.min(8, Math.max(3, Math.ceil(from.length / 12)));
                const typFr = Math.min(26, Math.max(6, Math.ceil(to.length / 4)));
                const t0 = performance.now() + i * 1.5 * F;
                const step = (now) => {
                    if (run !== typeRun) return finish(it);
                    const f = (now - t0) / F;
                    if (f < 0) return requestAnimationFrame(step);
                    it.el.classList.add('is-typing');
                    if (f < delFr) it.el.textContent = from.slice(0, Math.round(from.length * (1 - f / delFr)));
                    else if (f < delFr + typFr) it.el.textContent = to.slice(0, Math.round(to.length * ((f - delFr) / typFr)));
                    else return finish(it);
                    requestAnimationFrame(step);
                };
                requestAnimationFrame(step);
            });
        });
    }

    function applyLanguage(l, animate) {
        lang = l;
        document.documentElement.lang = HTML_LANG[l];
        const items = [];
        $$('[data-key]').forEach((el) => {
            const v = translations[l][el.dataset.key] ?? translations.en[el.dataset.key];
            if (v != null && el.innerHTML !== v) items.push({ el, html: v });
        });
        $$('.cv-link').forEach((a) => { a.href = cvHref(l); });
        $('#langCurrent').textContent = l.toUpperCase();
        $$('.lang__opt').forEach((o) => o.setAttribute('aria-checked', String(o.dataset.lang === l)));
        buildMarquee();
        refreshPeekLabels();
        const after = () => { splitLead(); refreshPeekLabels(); };
        if (animate && !reduce) typeSwap(items).then(() => { if (lang === l) after(); });
        else { items.forEach((it) => { it.el.innerHTML = it.html; }); after(); }
    }

    function setLanguage(l, animate = false) {
        if (!LANGS.includes(l)) return Promise.resolve();
        store.set('language', l);
        return ensureLang(l).then(() => applyLanguage(l, animate))
            .catch(() => { if (l !== 'en') return setLanguage('en', animate); });
    }

    /* ---------------- loader ---------------- */

    function runLoader(done) {
        const el = $('#loader');
        const seen = store.get('seen', sessionStorage);
        if (reduce || seen) { el.classList.add('is-gone'); done(); return; }
        store.set('seen', '1', sessionStorage);
        const pct = $('.loader__pct', el), fill = $('.loader__ascii b', el), rest = $('.loader__ascii span', el);
        const CELLS = 16;
        const start = performance.now(), dur = 54 * F;
        let fontsOk = false;
        (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { fontsOk = true; });
        const tick = (now) => {
            let p = Math.min(1, (now - start) / dur);
            if (!fontsOk) p = Math.min(p, 0.86);
            const e = 1 - Math.pow(1 - p, 3);
            pct.textContent = String(Math.round(e * 100)).padStart(2, '0');
            const k = Math.round(e * CELLS);
            fill.textContent = '#'.repeat(k); rest.textContent = '·'.repeat(CELLS - k);
            if (p < 1) return requestAnimationFrame(tick);
            setTimeout(() => {
                el.classList.add('is-done');
                done();
                setTimeout(() => el.classList.add('is-gone'), 30 * F);
            }, 6 * F);
        };
        requestAnimationFrame(tick);
        // trava de segurança: nunca prender o visitante no loader
        setTimeout(() => { fontsOk = true; }, 2500);
    }

    /* ---------------- header + menu + idioma ---------------- */

    function initHeader() {
        const h = $('#header');
        let last = 0;
        const on = () => {
            const y = scrollY;
            h.classList.toggle('is-solid', y > 24);
            const hide = y > last && y > 400 && !document.body.classList.contains('is-locked');
            h.classList.toggle('is-hidden', hide);
            last = y;
        };
        addEventListener('scroll', on, { passive: true });
        on();
    }

    function initMenu() {
        const btn = $('#menuBtn'), ov = $('#overlay');
        let closeTimer;
        const setOpen = (open) => {
            btn.setAttribute('aria-expanded', String(open));
            ov.setAttribute('aria-hidden', String(!open));
            document.body.classList.toggle('is-locked', open);
            clearTimeout(closeTimer);
            if (open) {
                ov.classList.remove('is-closing');
                ov.classList.add('is-open');
                lenis && lenis.stop();
                setTimeout(() => { const a = $('.overlay__nav a', ov); a && a.focus({ preventScroll: true }); }, 14 * F);
            } else {
                ov.classList.add('is-closing');
                ov.classList.remove('is-open');
                lenis && lenis.start();
                closeTimer = setTimeout(() => ov.classList.remove('is-closing'), 24 * F);
            }
        };
        btn.addEventListener('click', () => setOpen(btn.getAttribute('aria-expanded') !== 'true'));
        $$('a', ov).forEach((a) => a.addEventListener('click', () => setOpen(false)));
        addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { setOpen(false); btn.focus(); }
        });
    }

    function initLang() {
        const btn = $('#langBtn'), menu = $('#langMenu');
        const set = (open) => { btn.setAttribute('aria-expanded', String(open)); menu.classList.toggle('is-open', open); };
        btn.addEventListener('click', (e) => { e.stopPropagation(); set(!menu.classList.contains('is-open')); });
        $$('.lang__opt', menu).forEach((o) => o.addEventListener('click', () => { set(false); btn.focus(); setLanguage(o.dataset.lang, true).then(() => track('lang')); }));
        document.addEventListener('click', (e) => { if (!menu.contains(e.target)) set(false); });
        addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
    }

    /* ---------------- scroll suave ---------------- */

    let lenis = null;
    function initScroll() {
        if (!reduce && fine && window.Lenis) {
            lenis = new Lenis({ duration: 1.1, easing: (x) => 1 - Math.pow(1 - x, 4) });
            const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
            requestAnimationFrame(raf);
        }
        $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
            const id = a.getAttribute('href');
            const target = id.length > 1 ? $(id) : null;
            if (!target) return;
            e.preventDefault();
            if (lenis) lenis.scrollTo(target, { offset: id === '#home' ? 0 : -60 });
            else target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
            history.replaceState(null, '', id);
        }));
    }

    /* ---------------- revelações ---------------- */

    function initReveals() {
        const els = $$('[data-reveal], [data-split]');
        if (reduce || !('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('is-in')); return; }
        const io = new IntersectionObserver((entries) => {
            entries.forEach((en) => {
                if (!en.isIntersecting) return;
                en.target.classList.add('is-in');
                io.unobserve(en.target);
            });
        }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
        els.forEach((e) => io.observe(e));
    }

    /* lead "Sobre": acende palavra a palavra conforme o scroll */
    let leadWords = [];
    function splitLead() {
        const el = $('#aboutLead');
        if (!el) return;
        const text = el.textContent.trim();
        el.innerHTML = text.split(/\s+/).map((w) => `<span class="w">${w.replace(/</g, '&lt;')}</span>`).join(' ');
        leadWords = $$('.w', el);
        if (reduce) leadWords.forEach((w) => w.classList.add('is-lit'));
        else onScrollFx();
    }

    /* timeline + lead + parallax do rodapé num só handler */
    const rail = $('.timeline__rail i'), tl = $('#timeline'), giant = $('.footer__giant'), progress = $('.progress');
    const cssScroll = !reduce && window.CSS && CSS.supports('animation-timeline: view()');
    function onScrollFx() {
        const vh = innerHeight;
        if (tl && rail) {
            const r = tl.getBoundingClientRect();
            const p = Math.min(1, Math.max(0, (vh * 0.6 - r.top) / r.height));
            rail.style.setProperty('--prog', p.toFixed(4));
        }
        if (leadWords.length && !reduce) {
            const r = $('#aboutLead').getBoundingClientRect();
            const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.55)));
            const n = Math.round(p * leadWords.length);
            leadWords.forEach((w, i) => w.classList.toggle('is-lit', i < n));
        }
        if (progress && !cssScroll) {
            const max = document.documentElement.scrollHeight - vh;
            progress.style.setProperty('--sp', max > 0 ? (scrollY / max).toFixed(4) : 0);
        }
        if (giant && !reduce && !cssScroll) {
            const r = giant.getBoundingClientRect();
            const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.7)));
            giant.style.setProperty('--gy', `${(1 - p) * 30}%`);
        }
    }
    function initScrollFx() {
        let ticking = false;
        addEventListener('scroll', () => {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(() => { onScrollFx(); ticking = false; });
        }, { passive: true });
        addEventListener('resize', onScrollFx);
        onScrollFx();
    }

    /* rótulos que "decodificam" em ASCII ao entrar na tela */
    const GLYPHS = '!<>-_\\/[]{}=+*^?#%@01';
    function scramble(el) {
        const label = () => (el.dataset.key ? t(el.dataset.key) : el.dataset.text);
        if (!el.dataset.key) el.dataset.text = el.textContent;
        const target = label();
        if (reduce || !target) return;
        const total = 22, start = performance.now();
        const step = (now) => {
            const f = Math.min(total, Math.floor((now - start) / F));
            const solved = Math.floor((f / total) * target.length);
            el.textContent = target.slice(0, solved) + [...target.slice(solved)]
                .map((c) => (c === ' ' ? ' ' : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join('');
            if (f < total) requestAnimationFrame(step);
            else el.textContent = label();
        };
        requestAnimationFrame(step);
    }
    function initScramble() {
        const els = $$('[data-scramble]');
        if (reduce || !('IntersectionObserver' in window)) return;
        const io = new IntersectionObserver((entries) => entries.forEach((en) => {
            if (en.isIntersecting) { scramble(en.target); io.unobserve(en.target); }
        }), { threshold: 1 });
        els.forEach((e) => io.observe(e));
    }

    /* contadores */
    function initCounters() {
        const els = $$('[data-count]');
        els.forEach((el) => {
            if (el.dataset.countSince) {
                const since = new Date(el.dataset.countSince + 'T00:00:00');
                el.dataset.count = String(Math.max(1, Math.floor((Date.now() - since) / (365.25 * 864e5))));
            }
        });
        const run = (el) => {
            const end = +el.dataset.count;
            if (reduce) { el.textContent = end; return; }
            const start = performance.now(), dur = 42 * F;
            const tick = (now) => {
                const p = Math.min(1, (now - start) / dur);
                el.textContent = Math.round(end * (1 - Math.pow(1 - p, 4)));
                if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        };
        if (!('IntersectionObserver' in window)) { els.forEach(run); return; }
        const io = new IntersectionObserver((entries) => entries.forEach((en) => {
            if (en.isIntersecting) { run(en.target); io.unobserve(en.target); }
        }), { threshold: 0.6 });
        els.forEach((e) => io.observe(e));
    }

    /* ---------------- marquee ---------------- */

    function buildMarquee() {
        const items = t('marquee').split(',');
        $$('[data-marquee]').forEach((m, idx) => {
            const list = idx % 2 ? [...items].reverse() : items;
            const set = `<div class="marquee__set">${list.map((s) => `<span class="marquee__item">${s}</span>`).join('')}</div>`;
            m.innerHTML = set + set;
        });
    }

    /* ---------------- capas gerativas ---------------- */

    function rng(seed) {
        let s = seed >>> 0;
        return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
    }
    const W = 800, H = 500;
    const ART = {
        contour(r) { // curvas de nível: lote georreferenciado
            let out = '';
            for (let k = 0; k < 14; k++) {
                const rx = 60 + k * 34, ry = 38 + k * 22, cx = 560, cy = 170;
                let d = '';
                for (let a = 0; a <= 64; a++) {
                    const th = (a / 64) * Math.PI * 2;
                    const wob = 1 + 0.12 * Math.sin(th * 3 + k * 0.7) + 0.05 * Math.sin(th * 7 + k);
                    d += `${a ? 'L' : 'M'}${(cx + Math.cos(th) * rx * wob).toFixed(1)},${(cy + Math.sin(th) * ry * wob).toFixed(1)}`;
                }
                out += `<path d="${d}Z" opacity="${(0.32 - k * 0.018).toFixed(3)}"/>`;
            }
            return out + `<path d="M520 120 L610 140 L600 215 L505 200 Z" stroke="var(--accent)" stroke-width="1.6" opacity=".9"/>`;
        },
        rings(r) { // radar de editais
            let out = '';
            for (let k = 1; k <= 7; k++) out += `<circle cx="590" cy="190" r="${k * 46}" opacity="${0.3 - k * 0.03}"/>`;
            for (let i = 0; i < 26; i++) {
                const a = r() * Math.PI * 2, d = 40 + r() * 280;
                const hit = i % 9 === 0;
                out += `<circle cx="${(590 + Math.cos(a) * d).toFixed(1)}" cy="${(190 + Math.sin(a) * d).toFixed(1)}" r="${hit ? 4 : 2}" fill="${hit ? 'var(--accent)' : 'currentColor'}" stroke="none" opacity="${hit ? 1 : 0.35}"/>`;
            }
            return out + `<path d="M590 190 L870 40" opacity=".35"/>`;
        },
        bars(r) { // curva de consumo de energia
            let out = '';
            for (let i = 0; i < 48; i++) {
                const h = 40 + (Math.sin(i / 5) * 0.5 + 0.5) * 160 + r() * 60;
                out += `<rect x="${330 + i * 10}" y="${330 - h}" width="5" height="${h}" fill="${i === 37 ? 'var(--accent)' : 'currentColor'}" stroke="none" opacity="${i === 37 ? 1 : 0.16}"/>`;
            }
            return out;
        },
        ledger(r) { // lote CNAB: linhas de registro
            let out = '';
            for (let i = 0; i < 17; i++) {
                const y = 110 + i * 16, len = 160 + r() * 300;
                out += `<path d="M380 ${y} H${(380 + len).toFixed(0)}" opacity="${i === 6 ? 1 : 0.2}" ${i === 6 ? 'stroke="var(--accent)" stroke-width="2"' : ''}/>`;
                out += `<path d="M360 ${y} h8" opacity=".35"/>`;
            }
            return out;
        },
        chain(r) { // blocos encadeados com hash
            let out = '';
            for (let i = 0; i < 5; i++) {
                const x = 300 + i * 100, y = 110 + (i % 2) * 40;
                out += `<rect x="${x}" y="${y}" width="70" height="70" rx="3" opacity="${i === 3 ? 1 : 0.3}" ${i === 3 ? 'stroke="var(--accent)"' : ''}/>`;
                if (i < 4) out += `<path d="M${x + 70} ${y + 35} L${x + 100} ${y + 35 + ((i + 1) % 2 ? 40 : -40)}" opacity=".3"/>`;
                for (let j = 0; j < 3; j++) out += `<path d="M${x + 14} ${y + 20 + j * 14} h${20 + r() * 30}" opacity=".25"/>`;
            }
            return out;
        },
        wave(r) { // sinal de bem-estar
            let out = '';
            for (let k = 0; k < 9; k++) {
                let d = '';
                for (let x = 300; x <= W; x += 8) {
                    const y = 170 + Math.sin(x / 46 + k * 0.5) * (18 + k * 6) + Math.sin(x / 13 + k) * 4;
                    d += `${x === 300 ? 'M' : 'L'}${x},${(y + k * 6).toFixed(1)}`;
                }
                out += `<path d="${d}" opacity="${k === 4 ? 1 : 0.18}" ${k === 4 ? 'stroke="var(--accent)" stroke-width="1.6"' : ''}/>`;
            }
            return out;
        },
        scatter(r) { // dispersão + fronteira de decisão
            let out = '';
            for (let i = 0; i < 90; i++) {
                const x = 330 + r() * 440, y = 30 + r() * 300;
                const above = y < 330 - (x - 330) * 0.62;
                out += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.4" fill="currentColor" stroke="none" opacity="${above ? 0.42 : 0.14}"/>`;
            }
            return out + `<path d="M330 330 L780 51" stroke="var(--accent)" stroke-width="1.6"/>`;
        },
        pipe(r) { // documentos → modelo → campos
            let out = '';
            for (let i = 0; i < 5; i++) out += `<rect x="${330 + i * 8}" y="${60 + i * 8}" width="90" height="120" rx="2" opacity="${0.12 + i * 0.05}"/>`;
            out += `<path d="M450 140 H560" opacity=".4"/><circle cx="600" cy="140" r="38" stroke="var(--accent)" stroke-width="1.6"/>`;
            for (let i = 0; i < 6; i++) out += `<path d="M640 140 L700 ${70 + i * 28} h${40 + r() * 50}" opacity=".3"/>`;
            return out;
        }
    };
    function buildCovers() {
        $$('.cover[data-art]').forEach((c, i) => {
            const fn = ART[c.dataset.art];
            if (!fn) return;
            $('.cover__art', c).innerHTML =
                `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMaxYMin slice" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true">${fn(rng(i * 7919 + 17))}</svg>`;
            if (fine) c.addEventListener('pointermove', (e) => {
                const b = c.getBoundingClientRect();
                c.style.setProperty('--cx', `${e.clientX - b.left}px`);
                c.style.setProperty('--cy', `${e.clientY - b.top}px`);
            });
        });
    }

    /* ---------------- índice de projetos ---------------- */

    function initIndex() {
        const list = $('#idxList');
        $$('.idx__row', list).forEach((row) => row.addEventListener('click', () => {
            const li = row.closest('.idx');
            const open = !li.classList.contains('is-open');
            li.classList.toggle('is-open', open);
            row.setAttribute('aria-expanded', String(open));
        }));
        $$('.filter').forEach((f) => f.addEventListener('click', () => {
            const cat = f.dataset.filter;
            $$('.filter').forEach((x) => x.setAttribute('aria-pressed', String(x === f)));
            $$('.idx', list).forEach((li) => { li.hidden = cat !== 'all' && li.dataset.cat !== cat; });
        }));
    }

    const peek = $('.peek');
    function refreshPeekLabels() { /* rótulo é lido na hora do hover; nada a cachear */ }
    function initPeek() {
        if (!fine || reduce) return;
        const m = $('.peek__m', peek), l = $('.peek__l', peek);
        let x = 0, y = 0, px = 0, py = 0, raf = 0;
        const loop = () => {
            px += (x - px) * 0.18; py += (y - py) * 0.18;
            peek.style.transform = `translate3d(${px + 24}px, ${py - 40}px, 0)`;
            raf = requestAnimationFrame(loop);
        };
        $$('.idx').forEach((li) => {
            const row = $('.idx__row', li);
            row.addEventListener('pointerenter', (e) => {
                m.textContent = li.dataset.peek;
                l.textContent = t(li.dataset.peekKey);
                x = px = e.clientX; y = py = e.clientY;
                peek.classList.add('is-on');
                if (!raf) loop();
            });
            row.addEventListener('pointermove', (e) => { x = e.clientX; y = e.clientY; });
            row.addEventListener('pointerleave', () => {
                peek.classList.remove('is-on');
                cancelAnimationFrame(raf); raf = 0;
            });
        });
    }

    /* ---------------- stack ---------------- */

    const STACK = [
        ['go', 'Go'], ['python', 'Python'], ['typescript', 'TypeScript'], ['javascript', 'JavaScript'], ['php', 'PHP'], ['openjdk', 'Java'],
        ['dart', 'Dart'], ['kotlin', 'Kotlin'], ['swift', 'Swift'], ['react', 'React'], ['nextdotjs', 'Next.js'],
        ['nestjs', 'NestJS'], ['nodedotjs', 'Node.js'], ['fastapi', 'FastAPI'], ['laravel', 'Laravel'], ['springboot', 'Spring Boot'], ['flutter', 'Flutter'],
        ['expo', 'Expo'], ['postgresql', 'PostgreSQL'], ['mysql', 'MySQL'], ['redis', 'Redis'], ['prisma', 'Prisma'],
        ['rabbitmq', 'RabbitMQ'], ['apacheairflow', 'Airflow'], ['pytorch', 'PyTorch'], ['tensorflow', 'TensorFlow'], ['anthropic', 'Claude'],
        ['docker', 'Docker'], ['kubernetes', 'Kubernetes'], ['linux', 'Linux'], ['githubactions', 'GitHub Actions'], ['caddy', 'Caddy'],
        ['prometheus', 'Prometheus'], ['grafana', 'Grafana'], ['firebase', 'Firebase'], ['stripe', 'Stripe']
    ];
    function buildStack() {
        const ul = $('#stack');
        ul.innerHTML = STACK.map(([slug, name]) =>
            `<li class="tech"><img src="https://cdn.jsdelivr.net/npm/simple-icons@13.0.0/icons/${slug}.svg" alt="" width="22" height="22" loading="lazy" decoding="async"><span>${name}</span></li>`
        ).join('');
    }

    /* ---------------- pequenos detalhes ---------------- */

    function initClock() {
        const els = $$('[data-clock]');
        const fmt = new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' });
        const tick = () => { const s = fmt.format(new Date()); els.forEach((e) => { e.textContent = s; }); };
        tick();
        setInterval(tick, 15000);
    }

    function initCopy() {
        const b = $('#copyMail');
        if (!b) return;
        b.addEventListener('click', async () => {
            const span = $('span', b);
            try {
                await navigator.clipboard.writeText(b.dataset.mail);
                span.textContent = t('contactCopied');
            } catch {
                location.href = 'mailto:' + b.dataset.mail;
                return;
            }
            setTimeout(() => { span.textContent = t('contactCopy'); }, 60 * F);
        });
    }

    function initPointer() {
        if (!fine || reduce) return;
        const atmo = $('.atmo'), cur = $('.cursor');
        let mx = innerWidth * 0.7, my = innerHeight * 0.2, cx = mx, cy = my;
        addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; cur.classList.add('is-on'); }, { passive: true });
        document.addEventListener('pointerleave', () => cur.classList.remove('is-on'));
        const loop = () => {
            cx += (mx - cx) * 0.22; cy += (my - cy) * 0.22;
            cur.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
            atmo.style.setProperty('--mx', `${mx}px`);
            atmo.style.setProperty('--my', `${my}px`);
            requestAnimationFrame(loop);
        };
        loop();
        const hov = 'a, button, .idx__row, input, textarea, label.consent';
        document.addEventListener('pointerover', (e) => { if (e.target.closest(hov)) cur.classList.add('is-hover'); });
        document.addEventListener('pointerout', (e) => { if (e.target.closest(hov) && !(e.relatedTarget && e.relatedTarget.closest(hov))) cur.classList.remove('is-hover'); });

        $$('.magnetic').forEach((el) => {
            el.addEventListener('pointermove', (e) => {
                const b = el.getBoundingClientRect();
                const dx = (e.clientX - b.left - b.width / 2) * 0.22, dy = (e.clientY - b.top - b.height / 2) * 0.3;
                el.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
            });
            el.addEventListener('pointerleave', () => { el.style.transform = ''; });
        });
    }

    /* ---------------- formulário de contato ---------------- */

    function initContactForm() {
        const form = $('#contactForm');
        if (!form) return;
        const ENDPOINT = 'https://doublethree.com.br/api/portfolio-contact';
        const submit = $('#contactSubmit'), status = $('#contactStatus');
        const sent = $('#contactSent'), again = $('#contactAgain');
        const label = submit.querySelector('[data-key="formSubmit"]');

        const setStatus = (msg, kind) => {
            status.textContent = msg || '';
            status.className = 'form-status' + (kind ? ' form-status-' + kind : '');
        };
        const busy = (on) => {
            submit.disabled = on;
            submit.classList.toggle('is-sending', on);
            label.textContent = on ? t('formSending') : t('formSubmit');
        };

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const name = form.name.value.trim(), email = form.email.value.trim();
            const subject = form.subject.value.trim(), message = form.message.value.trim();
            if (!name || !email || !subject || !message) return setStatus(t('formErrorRequired'), 'error');
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setStatus(t('formErrorEmail'), 'error');
            if (!form.consent.checked) return setStatus(t('formErrorConsent'), 'error');

            setStatus('', null);
            busy(true);
            const ctrl = new AbortController();
            const timer = setTimeout(() => ctrl.abort(), 15000);
            try {
                const res = await fetch(ENDPOINT, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, email, subject, message, website: form.website.value }),
                    signal: ctrl.signal
                });
                if (res.status === 201) {
                    form.reset();
                    form.hidden = true;
                    sent.hidden = false;
                    sent.focus();
                    return;
                }
                if (res.status === 429) return setStatus(t('formErrorRate'), 'error');
                let body = null;
                try { body = await res.json(); } catch { /* sem corpo JSON */ }
                if (res.status === 400 && body && body.error) return setStatus(body.error, 'error');
                setStatus(t('formErrorGeneric'), 'error');
            } catch {
                setStatus(t('formErrorNetwork'), 'error');
            } finally {
                clearTimeout(timer);
                busy(false);
            }
        });

        again.addEventListener('click', () => {
            sent.hidden = true;
            form.hidden = false;
            setStatus('', null);
            form.name.focus();
        });
    }

    /* ---------------- métricas first-party + consentimento ----------------
       Sem consentimento: só contagem anônima (nada gravado no aparelho).
       Com consentimento: id anônimo em localStorage para contar retorno.
       GPC / Do Not Track valem como "só o essencial". O painel marca 'notrack'. */
    const TRACK = 'https://doublethree.com.br/api/portfolio-track';
    const rid = () => (crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now().toString(36));
    const sid = rid();
    const born = performance.now();
    const gpc = navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';
    const offTrack = store.get('notrack') === '1' || /^(localhost|127\.)/.test(location.hostname);
    const consent = () => (gpc ? 'essential' : store.get('consent'));
    // GPC/DNT ligado depois do aceite: o id de retorno sai do aparelho também
    if (gpc) { try { localStorage.removeItem('vid'); } catch { /* bloqueado */ } }
    function track(t, extra = {}) {
        if (offTrack) return;
        const body = { t, s: sid, l: lang, ...extra };
        if (consent() === 'all') {
            let v = store.get('vid');
            if (!v) { v = rid(); store.set('vid', v); }
            body.v = v;
        }
        const data = JSON.stringify(body);
        try {
            if (navigator.sendBeacon && navigator.sendBeacon(TRACK, new Blob([data], { type: 'text/plain' }))) return;
        } catch { /* cai no fetch */ }
        fetch(TRACK, { method: 'POST', body: data, keepalive: true, mode: 'no-cors', headers: { 'Content-Type': 'text/plain' } }).catch(() => {});
    }
    function initAnalytics() {
        const q = new URLSearchParams(location.search);
        track('pv', { p: location.pathname, r: document.referrer || undefined, u: q.get('utm_source') || q.get('ref') || undefined, w: screen.width });
        if ('IntersectionObserver' in window) {
            const io = new IntersectionObserver((en) => en.forEach((e) => {
                if (e.isIntersecting) { track('sec', { sec: e.target.id }); io.unobserve(e.target); }
            }), { threshold: 0.35 });
            $$('main section[id]').forEach((s) => io.observe(s));
        }
        document.addEventListener('click', (e) => {
            const a = e.target.closest && e.target.closest('a');
            if (!a) return;
            if (a.classList.contains('cv-link')) track('cv');
            else if (a.host && a.host !== location.host) track('out', { sec: (a.hostname.split('.').slice(-2, -1)[0] || '').slice(0, 40) });
        });
        let left = false;
        const leave = () => { if (left) return; left = true; track('leave', { d: Math.round((performance.now() - born) / 1000) }); };
        addEventListener('pagehide', leave);
        document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') leave(); else left = false; });
    }

    function initCookies() {
        const box = $('#cookie');
        if (!box) return;
        const show = (on) => {
            box.hidden = !on;
            if (on) requestAnimationFrame(() => box.classList.add('is-in'));
            else box.classList.remove('is-in');
        };
        const decide = (v) => {
            store.set('consent', v);
            if (v !== 'all') { try { localStorage.removeItem('vid'); } catch { /* bloqueado */ } }
            show(false);
        };
        $('#ckAccept').addEventListener('click', () => decide('all'));
        $('#ckReject').addEventListener('click', () => decide('essential'));
        const open = $('#ckOpen');
        if (open) open.addEventListener('click', () => { show(true); $('#ckAccept').focus(); });
        if (!consent()) setTimeout(() => show(true), 40 * F);
    }

    /* ---------------- boot ---------------- */

    buildStack();
    buildCovers();
    const wanted = lang;
    applyLanguage(translations[wanted] ? wanted : 'en', false);
    if (!translations[wanted]) setLanguage(wanted, false);
    initHeader();
    initMenu();
    initLang();
    initIndex();
    initCounters();
    initClock();
    initCopy();
    initContactForm();
    initCookies();
    initAnalytics();
    initScrollFx();

    const start = () => {
        initScroll();
        initReveals();
        initPeek();
        initScramble();
        initPointer();
    };
    runLoader(() => {
        document.body.classList.add('is-ready');
        start();
    });
})();

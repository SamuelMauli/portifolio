/* Campos ASCII (asciify-engine, preset Field + cenas por projeto).
   Módulo separado: se o CDN ou o WebGL2 falharem, o site segue com a arte SVG das capas
   e o fundo liso. Um ciclo de vida por campo; tudo é destruído em pagehide. */
const KIT = 'https://cdn.jsdelivr.net/npm/asciify-engine@4.33.0/dist/kit.js';

// Seleção do /backgrounds "Field": original · bayer4 · dither 0 · dark · ink graphite
// · speed 1 · size 13 · standard · flow · hover lantern · mark glyph.
const FIELD = {
    palette: '#7d7b75',
    charset: ' .:-=+*#%@',
    cursor: 'lantern',
    mark: 'glyph',
    speed: 1,
    cellSize: 13,
    opacity: 1,
    dither: 0,
};

// Uma cena por projeto, escolhida pelo assunto. Só presets que preenchem a área toda:
// contour/drift/mesh/ripple/interference/cascade desenham na borda (feitos p/ contornar conteúdo).
const COVER_SCENE = {
    contour: 'moire',    // Terra-fy: faixas de relevo
    rings: 'halo',       // Licitaqui: busca semântica
    bars: 'circuit',     // Wave Energia: rede elétrica
    ledger: 'weave',     // PaymentsHub: trama de transações
    chain: 'dna',        // GreenChain: cadeia encadeada
    wave: 'silk',        // OnMe: calmo, orgânico
    scatter: 'facet',    // Lexis Predict: pontos de dados
    pipe: 'veil',        // Pipeline: fluxo de documentos
};

function hasWebGL2() {
    try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; }
}

// Área livre com o formato do texto: uma caixa por linha (Range.getClientRects), em px da viewport.
// O engine lê a função a cada frame; devolve o MESMO array até algo mexer (scroll/resize/fonte).
function textRects(scope, selector) {
    let cache = null;
    const dirty = () => { cache = null; };
    addEventListener('scroll', dirty, { passive: true });
    addEventListener('resize', dirty);
    document.fonts?.ready.then(dirty);
    [600, 1400, 2600].forEach((ms) => setTimeout(dirty, ms)); // entrada animada do hero
    return () => {
        if (cache) return cache;
        const out = [];
        scope.querySelectorAll(selector).forEach((el) => {
            const range = document.createRange();
            range.selectNodeContents(el);
            for (const r of range.getClientRects()) {
                if (r.width > 1 && r.height > 1) out.push({ left: r.left, top: r.top, width: r.width, height: r.height });
            }
        });
        cache = out;
        return cache;
    };
}

// Como textRects, mas com a caixa inteira de cada elemento (colunas, formulário).
function boxRects(scope, selector) {
    let cache = null;
    const dirty = () => { cache = null; };
    addEventListener('scroll', dirty, { passive: true });
    addEventListener('resize', dirty);
    document.fonts?.ready.then(dirty);
    return () => {
        if (cache) return cache;
        cache = [...scope.querySelectorAll(selector)].map((el) => {
            const r = el.getBoundingClientRect();
            return { left: r.left, top: r.top, width: r.width, height: r.height };
        }).filter((r) => r.width > 1 && r.height > 1);
        return cache;
    };
}

async function boot() {
    const root = document.documentElement;
    if (!hasWebGL2()) { root.dataset.ascii = 'off'; return; }

    let kit;
    try {
        kit = await import(KIT);
    } catch (err) {
        root.dataset.ascii = 'off';
        console.warn('[ascii] engine indisponível, mantendo fallback', err && err.message);
        return;
    }

    const handles = [];
    kit.setFieldBudget?.(4);

    const hero = document.querySelector('#home');
    if (hero) {
        const host = hero.querySelector('.hero__field');
        try {
            handles.push(kit.background(host, {
                ...FIELD,
                preset: kit.wordField,
                text: host.dataset.word || 'MAULI',
                clear: textRects(hero, '.hero__name .line, .hero__role, .hero__desc, .hero__ctas a'),
                clearPadding: 10,
                clearSoftness: 32,
            }));
        } catch (err) { console.warn('[ascii] hero', err && err.message); }
    }

    document.querySelectorAll('.cover[data-art]').forEach((cover) => {
        const preset = kit[COVER_SCENE[cover.dataset.art]];
        const host = cover.querySelector('.cover__ascii');
        if (!preset || !host) return;
        try {
            handles.push(kit.background(host, {
                ...FIELD,
                preset,
                cellSize: 11,
                accent: '#f2b450',
                clear: false,
            }));
            cover.classList.add('has-ascii');
        } catch (err) { console.warn('[ascii] capa', err && err.message); }
    });

    // fundo discreto em algumas seções: presets de contorno, que desenham em volta do conteúdo
    document.querySelectorAll('.section__field').forEach((host) => {
        const preset = kit[host.dataset.preset];
        const sec = host.parentElement;
        if (!preset || !sec) return;
        try {
            handles.push(kit.background(host, {
                ...FIELD,
                preset,
                palette: '#5f5d57',
                clear: boxRects(sec, host.dataset.clear),
                clearPadding: 24,
                clearSoftness: 56,
            }));
            sec.classList.add('has-field');
        } catch (err) { console.warn('[ascii] seção', err && err.message); }
    });

    root.dataset.ascii = 'on';
    addEventListener('pagehide', (e) => {
        if (e.persisted) return;
        handles.splice(0).forEach((h) => { try { h.destroy(); } catch { /* já liberado */ } });
    });
}

boot();

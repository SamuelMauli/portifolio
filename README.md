# Portfólio — Samuel Mauli

Site pessoal em **[samuelmauli.github.io/portifolio](https://samuelmauli.github.io/portifolio/)**: plataformas SaaS, apps mobile publicados e a infraestrutura que sustenta os dois.

HTML, CSS e JavaScript puros — sem framework, sem build step, sem dependência de runtime.

## Identidade

| Token | Valor |
|---|---|
| Fundo | `oklch(0.155 0.006 265)` — near-black frio |
| Texto | `oklch(0.95 0.004 265)` · `0.76` · `0.56` |
| Acento único | `oklch(0.82 0.145 72)` — âmbar, usado com parcimônia |
| Tipografia | Schibsted Grotesk (display/texto) · IBM Plex Mono só para dado exato |
| Movimento | durações em frames a 30fps, easing `cubic-bezier(.52,0,.48,1)` |

## Estrutura

```
index.html            página única: loader, hero, sobre, experiência,
                      projetos (8 destaques + índice com filtro), stack e contato
assets/css/site.css   tokens, layout e motion
assets/js/i18n.js     textos pt / en / es
assets/js/site.js     loader, menu, revelações, capas gerativas (SVG),
                      índice, cursor, relógio e formulário
Doc/                  currículos em PDF
```

## Rodar local

```bash
python3 -m http.server 8000   # http://localhost:8000
```

## Deploy

GitHub Pages pelo workflow em `.github/workflows/` — todo push em `main` publica.

## Acessibilidade

`prefers-reduced-motion` desliga loader, scroll suave, revelações, cursor e parallax.
Navegação por teclado no menu (Esc fecha), no seletor de idioma e no índice de projetos;
alvos de toque com no mínimo 44px.

---

© 2026 Samuel Mauli · [samuel.mauli@gmail.com](mailto:samuel.mauli@gmail.com) · [LinkedIn](https://www.linkedin.com/in/samuelmauli/)

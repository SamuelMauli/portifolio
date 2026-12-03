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
index.html              página única: loader, hero, sobre, experiência,
                        projetos, stack e contato
privacidade.html        política de privacidade e cookies (8 idiomas)
painel.html             painel de visitas (noindex, pede token)
assets/css/site.css     tokens, layout, motion, liquid glass
assets/js/i18n.js       textos pt / en / es (carregados sempre)
assets/js/i18n/xx.js    fr, de, it, ja, zh — carregados sob demanda
assets/js/privacy-i18n.js  textos da política
assets/js/site.js       i18n + efeito máquina de escrever, analytics, cookies, UI
assets/js/ascii.js      fundos ASCII (asciify-engine) do hero e das seções
cv/                     fonte do CV (HTML) + build para PDF
Doc/SamuelMauli_xx.pdf  CV de 1 página por idioma (pt en es fr de it ja zh)
```

## Idioma

Detecção: escolha salva (`localStorage.language`) → `navigator.languages` → inglês.
Faltou chave num idioma → cai para `en`, depois `pt`. O link do CV segue o idioma.

## CV

```bash
node cv/build.mjs            # gera os 8 PDFs em Doc/
node cv/build.mjs pt en      # só alguns
```
O build falha se algum idioma passar de 1 página. Textos em `cv/cv-i18n.js`.

## Analytics e painel

Métricas próprias, sem Google: o site manda beacons para
`https://doublethree.com.br/api/portfolio-track` (doublethree-api no dtvps).
IP não é gravado (hash com sal diário); id anônimo de retorno só com consentimento;
GPC/DNT respeitados; eventos com mais de 12 meses são apagados automaticamente.
Para não se contar, abra o `painel.html` uma vez no navegador: ele grava `notrack=1`.

Token do painel (fica só no servidor):
```bash
ssh dtvps cat /opt/doublethree/apps/doublethree-api/data/portfolio-painel.token
```

## Rodar local

```bash
python3 -m http.server 8000   # http://localhost:8000
```

## Deploy

GitHub Pages pelo workflow em `.github/workflows/` — todo push em `main` publica.

## Acessibilidade

`prefers-reduced-motion` desliga loader, scroll suave, revelações, cursor e parallax.
Troca de idioma com reduced-motion aplica o texto sem digitação. Navegação por teclado no menu (Esc fecha), no seletor de idioma e no índice de projetos;
alvos de toque com no mínimo 44px.

---

© 2026 Samuel Mauli · [samuel.mauli@gmail.com](mailto:samuel.mauli@gmail.com) · [LinkedIn](https://www.linkedin.com/in/samuelmauli/)

# Portfólio: gotchas

- **Nomes de arquivo case-sensitive no Pages, não no macOS.** `SamuelMauli_Es.pdf` → `_es.pdf` exige `git mv` (renomear só no Finder não muda o índice do git). PDFs: `Doc/SamuelMauli_<lang>.pdf`, lang minúsculo.
- **Cache-bust**: ao mudar CSS/JS, subir o `?v=` no `index.html` (e `cvHref`/`ensureLang` em `site.js` se mudar PDF ou i18n/xx.js).
- **Backend do contato + analytics** = `doublethree-api` em `dtvps:/opt/doublethree/apps/doublethree-api`: SEM git, roda no PM2 do usuário **deploy** (`sudo -u deploy -H bash -lc 'pm2 reload doublethree-api'`). O PM2 do root é outro daemon: `pm2 reload` como root dá "not found".
- Analytics desligado em `localhost` e com `localStorage.notrack=1`.
- `.impeccable/config.json` não vai para o commit.
- **CV**: `node cv/build.mjs [lang…]` gera `Doc/SamuelMauli_<lang>.pdf` e falha em overflow ou render vazio. Folga mínima hoje = en/es (~17px): qualquer bullet a mais precisa de corte em outro lugar. Mudou PDF → subir `V` em `site.js`.
- **Pages "No artifacts named github-pages"** com upload OK = instabilidade do GitHub; `gh run rerun <id>` resolve (às vezes precisa de 2).
- **Sem travessão (—) em nenhum texto** (site, CV, 8 idiomas): o Samuel acha que deixa cara de IA. Nem meia-risca (–): datas por extenso ("Desde 2024", "2024 a 2025"). Conferir com `grep -rlI "[—–]" --exclude-dir=.git .`.
- **Experiência**: Doublethree = Tech Lead (nunca "cofundador"); sem One Way e sem início de carreira (suporte/ICI/TRI CS).
- **"Anos de experiência" conta desde 2022** (`data-count-since="2022-01-07"`), mesmo sem o início de carreira no texto. Não mudar.

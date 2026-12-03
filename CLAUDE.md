# Portfólio — gotchas

- **Nomes de arquivo case-sensitive no Pages, não no macOS.** `SamuelMauli_Es.pdf` → `_es.pdf` exige `git mv` (renomear só no Finder não muda o índice do git). PDFs: `Doc/SamuelMauli_<lang>.pdf`, lang minúsculo.
- **Cache-bust**: ao mudar CSS/JS, subir o `?v=` no `index.html` (e `cvHref`/`ensureLang` em `site.js` se mudar PDF ou i18n/xx.js).
- **Backend do contato + analytics** = `doublethree-api` em `dtvps:/opt/doublethree/apps/doublethree-api` — SEM git, roda no PM2 do usuário **deploy** (`sudo -u deploy -H bash -lc 'pm2 reload doublethree-api'`). O PM2 do root é outro daemon: `pm2 reload` como root dá "not found".
- Analytics desligado em `localhost` e com `localStorage.notrack=1`.
- `.impeccable/config.json` não vai para o commit.

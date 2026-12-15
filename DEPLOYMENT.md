# EcoLife: publikimi hap pas hapi

Faqja është HTML, CSS dhe JavaScript. Nuk ka build. Skedarët janë në dosjen kryesore, bashkë me `assets/` dhe `vendor/`.

## 0. Para fillimit
- [ ] Vendosni skedarët e rinj mbi të vjetrit, që `assets/` të mbetet pranë `index.html` me fotot tuaja (7 foto, emrat duhet të jenë të njëjtë si në `index.html`, edhe shkronjat e vogla/mëdha).
- [ ] Kontrolloni që keni të drejtë t'i përdorni fotot publikisht.
- [ ] Hapni `index.html` dhe provoni menunë, temën dhe kuizin.

## 1. GitHub
Krijoni një repository bosh `ecolife` në github.com, pastaj në dosjen e projektit:

    git init
    git add .
    git commit -m "EcoLife website"
    git branch -M main
    git remote add origin https://github.com/EMRI-JUAJ/ecolife.git
    git push -u origin main

## 2. Cloudflare (zgjidhni NJË)
Emërtimet e butonave mund të ndryshojnë pak.

**Pages** (më e thjeshtë): Workers & Pages → Create → Pages → Connect to Git → `ecolife`.
Framework preset: **None**, Build command: bosh, Build output directory: **/**.

**Workers**: Workers & Pages → Create → Import a repository → `ecolife`.
Build command: bosh, Deploy command: `npx wrangler deploy`. Cilësimet lexohen nga `wrangler.jsonc` (emri i Worker-it duhet të jetë `ecolife`).

Mos aktivizoni Web Analytics automatik: rregulli CSP te `_headers` e bllokon skriptin dhe del gabim në console.

## 3. Domain falas
- **DigitalPlat FreeDomain** (dash.domain.digitalplat.org): emra si `ecolife.dpdns.org`, nëse është i lirë.
- **GitHub Student Developer Pack** (education.github.com/pack): për nxënës/studentë të verifikuar, zakonisht falas vetëm vitin e parë.

Lexoni kushtet (mosha, rinovimi) para regjistrimit, sepse mund të ndryshojnë.

1. Regjistroni domain-in.
2. Në Cloudflare: shtoni domain-in (plani Free). Merrni 2 nameservers.
3. Vendosini ato nameservers te faqja ku e regjistruat domain-in.
4. Prisni derisa Cloudflare ta shfaqë si **Active**.
5. Pages: projekti → Custom domains → Set up. Workers: Settings → Domains & Routes → Add → Custom domain.

## 4. Adresa në kod dhe sitemap
Në VS Code shtypni Ctrl+Shift+H dhe zëvendësoni `YOUR-DOMAIN` me domain-in (pa `https://`). Pastaj:
- [ ] `index.html`: hiqni rreshtin e parë të komentit (`<!-- After the domain works...`) dhe `-->` që e mbyll.
- [ ] `robots.txt`: hiqni `#` para `Sitemap:`.
- [ ] `sitemap.xml`: kontrolloni adresën; ndryshoni `lastmod` kur ndryshoni faqen.

Pastaj `git add .`, `git commit -m "Add domain"`, `git push`. Cloudflare publikon vetë.
Hapni `https://DOMAIN/sitemap.xml` dhe `https://DOMAIN/robots.txt` për kontroll.

## 5. Indeksimi
1. **Google Search Console** → Add property → **Domain** → shtoni rekordin TXT te DNS në Cloudflare → Verify.
2. Sitemaps → dërgoni `https://DOMAIN/sitemap.xml`.
3. URL Inspection → vendosni adresën → **Request indexing**.
4. **Bing Webmaster Tools** → Import from Google Search Console. Bing furnizon edhe shumë rezultate të DuckDuckGo dhe Yahoo.

Indeksimi mund të zgjasë nga disa ditë në disa javë dhe nuk garantohet.

## Si punon noindex
`_headers` u thotë motorëve të kërkimit të mos indeksojnë adresat `*.pages.dev` dhe `*.workers.dev`, përfshirë adresën kryesore falas. Domain-i juaj nuk preket.
Nëse vendosni të mos përdorni domain, fshini rregullat përkatëse, përndryshe faqja nuk do të shfaqet në Google.

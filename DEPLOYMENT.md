# Publikimi dhe indeksimi

EcoLife publikohet me GitHub Pages në [bardh1xyz.github.io/EcoLife-Website](https://bardh1xyz.github.io/EcoLife-Website/). Faqja është HTML, CSS dhe JavaScript i thjeshtë; nuk ka hap ndërtimi.

## Publikimi

1. Në GitHub, hapni repository-n `EcoLife-Website` dhe shkoni te **Settings → Pages**.
2. Te **Build and deployment**, zgjidhni **Deploy from a branch**, degën `main` dhe dosjen `/ (root)`.
3. Ruani ndryshimet dhe prisni derisa GitHub Pages të përfundojë publikimin.

Për ndryshime të reja, bëni commit dhe push në degën `main`. Kontrolloni faqen e publikuar dhe këto adresa:

- `https://bardh1xyz.github.io/EcoLife-Website/`
- `https://bardh1xyz.github.io/EcoLife-Website/robots.txt`
- `https://bardh1xyz.github.io/EcoLife-Website/sitemap.xml`

## Google Search Console

Prona URL-prefix për faqen është `https://bardh1xyz.github.io/EcoLife-Website/`. Verifikimi HTML është ruajtur në `index.html`. Te Search Console, dërgoni sitemap-in `https://bardh1xyz.github.io/EcoLife-Website/sitemap.xml` dhe përdorni **URL Inspection → Request indexing** për faqen kryesore.

Indeksimi dhe renditja varen nga Google dhe mund të marrin kohë. Titulli dhe përshkrimi përmendin EcoLife Kosova dhe riciklimin; për kërkime si “EcoLife Kosovo”, përmbajtja e faqes dhe lidhjet nga burime të tjera kanë më shumë vlerë se përsëritja e fjalëve kyçe. Kërkoni që shkolla ose faqja e projektit ta lidhë këtë adresë.

`_headers` është skedar konfigurimi i Cloudflare dhe nuk zbatohet nga GitHub Pages.

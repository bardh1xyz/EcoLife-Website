# Si ta shpjegojmë kodin

## Skedarët
- `index.html`: përmbajtja. `header` (menuja), `main` me `section`, `footer`. `id` si `#kuizi` përdoret nga linket.
- `style.css`: pamja. `script.js`: sjellja. `vendor/`: Bootstrap lokal (menuja në telefon dhe kolonat e footer-it).
- `_headers`: rregulla sigurie. `robots.txt` dhe `sitemap.xml`: për motorët e kërkimit.

## CSS
- **Ngjyrat** janë variabla te `:root`. `light-dark(a, b)` zgjedh ngjyrën e parë në temën e çelët dhe të dytën në të errëtën (kërkon shfletues të 2024 e tutje).
- **Grid** dhe **Flexbox** rreshtojnë kartat; `@media` i ndryshon për ekrane të vogla.
- **Harku i fotos**: `border-radius: 160px 160px 5px 5px` (rrumbullakos vetëm lart).
- **Header**: `position: sticky`. `scroll-padding-top` lë vend që titulli të mos fshihet poshtë tij.

- **Hover**: `.zoom` e mban kornizën, vetëm foto zmadhohet (`scale`). `@media (hover: hover)` vlen vetëm me maus.
- **Navbar në telefon**: butonat mbeten lart, linket hyjnë në menu.

## JavaScript
- **Linku aktiv**: një observer i dytë shënon seksionin që po lexoni.
- **Tema**: butoni ndryshon `data-theme`; `localStorage` e mban mend. `try/catch` sepse shfletuesi mund ta bllokojë.
- **Menuja**: Bootstrap e hap; ne e mbyllim pas klikimit ose me Escape.
- **Animacioni**: `IntersectionObserver` na tregon kur një element shfaqet në ekran. Shtojmë klasën `is-visible`; CSS e shfaq me një zbehje dhe ngritje të lehtë. Artikujt pranë njëri-tjetrit marrin një vonesë të shkurtër dhe pastaj `unobserve` i ndalon së ndjekuri.
- Pse `transform` dhe `opacity`? Shfletuesi i animon lehtë dhe elementet e tjera nuk lëvizin.
- **prefers-reduced-motion**: kush e ka fikur lëvizjen në pajisje sheh vetëm një zbehje, pa lëvizje.
- **Kuizi**: `preventDefault` ndal rifreskimin, `FormData` lexon përgjigjet, `filter(...).length` numëron të saktat.

## Pyetje të mundshme
- *Pse Bootstrap lokal?* Faqja nuk varet nga një server tjetër (CDN).
- *A ka databazë?* Jo, faqja është statike.
- *Çka bën CSP?* Lejon të ngarkohen vetëm skedarët e faqes sonë.

## Detajet e reja
- **`animation-fill-mode: backwards`**: pas animacionit elementi lirohet, prandaj hover mund ta ngrejë kartën.
- **Hija e header-it**: kur `scrollY > 10`, JavaScript shton klasën `scrolled`.
- **Ndërrimi i temës**: `startViewTransition` e bën zbehjen mes dy temave; shfletuesit pa të e ndërrojnë menjëherë.
- **`:has(input:checked)`**: CSS ngjyros rreshtin e përgjigjes së zgjedhur.

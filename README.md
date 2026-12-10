# TanEdiQ

Edija Tanona vietne [tanediq.com](https://tanediq.com), publicēta ar GitHub Pages.

| Ceļš | Saturs |
|---|---|
| `/` | TanEdiQ sākumlapa: darbi, par mani, kontakti |
| `/gramata/` | *AI risinājumu praktiskā pavārgrāmata* (ISBN 978-9934-38-841-5) |
| `/gramata/ieskats/` | Ieskats grāmatā: 19 lappuses (titullapa, par autoru, priekšvārds, saturs, 1. nodaļas sākums) |
| `/en/` | Sākumlapa angliski (darbi, par mani, kontakti) |
| `/en/book/` | *The Practical AI Solutions Cookbook*, angļu izdevums (ISBN 978-9934-38-865-1), Kindle e-grāmata Amazon |
| `/en/book/preview/` | Look inside: 20 lappuses no angļu grāmatas (titullapa, par autoru, Why this book?, priekšvārds, saturs, 1. nodaļas sākums) |
| `/assets/` | Kopīgais stils (`tanediq.css`), skripts (`tanediq.js`) un attēli |

Jaunu apakšlapu pievieno kā mapi ar `index.html`, kas ielādē `../assets/tanediq.css` un `../assets/tanediq.js`.
Tad pievieno tās adresi `sitemap.xml` un atjauno `lastmod` datumu, lai meklētāji to atrastu.

## Divas valodas (LV / EN)

- Latviešu lapas ir saknē, angļu lapas mapē `/en/`. Pāri: `/` ↔ `/en/`, `/gramata/` ↔ `/en/book/`, `/gramata/ieskats/` ↔ `/en/book/preview/`.
- Katras lapas galvenē ir pārslēgs **LV | EN**, kas ved uz to pašu lapu otrā valodā (nevis uz sākumlapu).
- Automātiskas pāradresācijas nav (tā traucētu meklētājiem un cilvēkiem, kas apzināti atver citu valodu). Ja pārlūka valoda neatbilst lapai, augšā parādās josla “This page is also available in English” / “Šī lapa ir pieejama arī latviešu valodā”. Izvēle (pārslēgs vai josla) tiek atcerēta pārlūkā (`localStorage`, atslēga `tq-lang`), sīkdatnes netiek lietotas.
- Katram pārim ir `hreflang` saites (`lv`, `en`, `x-default` → angļu versija) gan lapās, gan `sitemap.xml`.
- Grāmatas izdevumi ir sasaistīti: latviešu lapā ir bloks par angļu izdevumu, angļu lapā par latviešu izdevumu. JSON-LD: `workTranslation` / `translationOfWork`.
- Angļu grāmata Amazon (Kindle e-grāmata, ASIN B0HVBXDK3T, publicēta 2026-12-10): galvenā saite https://www.amazon.com/dp/B0HVBXDK3T, Eiropai arī https://www.amazon.nl/dp/B0HVBXDK3T. Saites ir `/en/book/` (hero, iegāde, specifikācija), `/en/book/preview/` (augšā un beigās), `/en/` un latviešu `/` un `/gramata/`. Mainot saiti, meklēt `B0HVBXDK3T` visos failos. Cenas (2026-12-10): Amazon.com $11.83, Amazon.nl €10,41. Ierakstītas `/en/book/` iegādes pogās, specifikācijā un JSON-LD `offers` (divi piedāvājumi); mainoties cenai, atjaunot visās trijās vietās.
- GoatCounter notikumi angļu lapās sākas ar `en/` (piem. `en/book/hero-preview`, `en/book/buy-preview`, `en/book/preview-buy-top`, `en/book/preview-buy`, `en/book/preview-back`, `en/book/preview-read-to-end`; Amazon klikšķi `en/book/hero-amazon`, `en/book/buy-amazon-com`, `en/book/buy-amazon-nl`, `en/book/spec-amazon`, `gramata/iegade-amazon`, `gramata/spec-amazon`), latviešu lapās paliek kā līdz šim (`gramata/...`).
- Jaunu lapu veido abās valodās un abas pievieno `sitemap.xml` ar `xhtml:link` alternatīvām.

## Meklētāji

- `sitemap.xml` un `robots.txt` ir saknē; galvenā adrese ir `https://tanediq.com/` (www pāradresē uz to).
- Katrai lapai ir `<title>`, `description`, `canonical` un Open Graph dati.
- Strukturētie dati (JSON-LD): sākumlapā WebSite, Organization (TanEdiQ) un Person (Edijs Tanons); grāmatas lapā Book (ISBN 9789934388415) un BreadcrumbList; angļu grāmatas lapā Book (ISBN 9789934388651).

## Logotips

`assets/logo/` satur TanEdiQ logotipu visos formātos:

| Fails | Lietojums |
|---|---|
| `tanediq-logo.svg` / `.png` | Pilnais logotips (zīme virs nosaukuma) gaišam fonam |
| `tanediq-logo-dark.svg` / `.png` | Tas pats tumšam fonam |
| `tanediq-lockup*.svg` / `.png` | Horizontālā versija (zīme blakus nosaukumam), galvenēm un e-pasta parakstam |
| `tanediq-mark*.svg` / `.png` | Tikai TQ zīme (avatāram, ikonām) |
| `tanediq-wordmark*.svg` | Tikai nosaukums TANEDIQ |
| `tanediq-og.png` | 1200×630 attēls kopīgošanai sociālajos tīklos |
| `icon-512.png` | Kvadrātveida ikona |

SVG ir vektoru formāts (asums jebkurā izmērā). PNG faili ir ar caurspīdīgu fonu.
Krāsas: tumši zila `#001c34`, zaļa `#65d505`, gaišā versija `#f2f5f9`.

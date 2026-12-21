# Använd repot som mall för en ny resa

Kopiera alla filer till ett nytt repo och byt innehållet. Kartan, filmen, planeraren och bloggen ska inte ändras.

1. **index.html** – byt blocket mellan `RESEDATA` och `SLUT RESEDATA`:
   - `P` koordinater, `BSTOPS` stoppen, `BMEDIA` bilder, `BREG` hur mycket karta som visas per stopp, `LABELS` namn på kartan
   - `IDS` ordningen. Första id ska vara `arn` (startpunkten, oavsett flygplats) och sista `home`
   - `PLANNED` stopp som resenären själv bestämt, `DEFN` nätter, `PLAN0.off` valfria tillägg, `PLAN0.dep` avresedag
   - `SEG` sträckor med tid och pris, `DEF` närmaste flygplats och rumspris, `APT` och `DIRECTS` flygplatser och direktlinjer
   - `OUTB`, `HOMEB`, `HKTP` och `legsBetween` ut- och hemresan, `D0` avresedag, `MAXD` dagar från avresa till hemkomst
   - `ACTS` aktiviteter (kr för två), `PRESETS` förslag i sökningen
   - `BSTOPS`, `BMEDIA` och `BREG` ligger i samma ordning som `IDS`
2. **index.html utanför blocket** – titel, varumärke, startbild, datum, ingress, valutakurs, localStorage-nycklarna (`th27…`), rutan `pbook`, texterna om hemresedagen, sökningens `lat`/`lon` och kartans förladdning (`const bb=`).
3. **plan.html** – hjältebild, stora drag, kartan (SVG), stoppen, schemat, praktiskt och källor.
4. **folj.html** – titel, beskrivning, datum, orten i poststämpeln och kartans startläge (`setView`).
5. **journal-demo.json** – exempelinlägg. `journal.json` ska ha `posts: []` och `now: null`. Planen i båda byggs av skriptet nedan.
6. **README.md** och exemplen i `tools/add_post.py`.
7. `node tools/check.js` testar allt och bygger om planen i journalfilerna. Ska sluta med `OK`.

Bilder: välj landskap, klippor, tempel och solnedgångar. Undvik strandbilder med folk, särskilt som startbild och första bild per stopp. Använd bara Wikimedias standardbredder (330, 500, 960, 1280, 1920, 3840), andra bredder kan blockeras.

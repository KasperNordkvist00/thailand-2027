# Thailand 2027

En resefilm på kartan: Köpenhamn → Phuket, Koh Lanta, Krabi, Chiang Mai, Bangkok och hem till Arlanda, 29 dec 2026 – 17 jan 2027. Byggd på samma mall som down-under-2027.

- `index.html` – filmen och planeraren
- `plan.html` – hela planen
- `folj.html` – resebloggen, läser `journal.json` (exempel: `folj.html?demo&idag=2027-01-10`)

Satellitbilder © Esri. Foton från Wikimedia Commons, fotograf anges på varje bild. Tider och priser är ungefärliga.

## Nytt inlägg i bloggen

```
python3 tools/add_post.py --place "Koh Lanta" --country Thailand --ll 7.61,99.04 \
  --title "Framme!" --text "Några rader" --caps "Bildtext 1|Bildtext 2" bild1.jpg bild2.jpg
```

Skriptet roterar och skalar ner bilderna och tar bort EXIF, så ingen exakt GPS publiceras.

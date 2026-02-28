# PictoTimer v1.0 Release Notes

## Overzicht
PictoTimer v1.0 levert een complete werkflow voor lesvoorbereiding en klasweergave met:
- PictoSets (meerdere sets, beheren en wisselen)
- Lesbeheer (mappen, lessen, lesinhoud per les)
- Fullscreen display met timer en interactieve onderdelen
- Import/Export in `.picto` formaat
- Browser-local opslag met reset naar basisinstellingen

## Belangrijkste functies in v1.0
- Lesbeheer met:
  - Lesmappen en lessen
  - Lesdoel, Lesinhoud (1 t/m 4), Spoorboekje
  - In-/uitklappen, hernoemen, verplaatsen, wissen
- PictoBeheer met:
  - Meerdere PictoSets
  - Pictogram toevoegen, bewerken, sorteren en verwijderen
  - Kopiëren/plakken tussen sets
- Keuzescherm:
  - Carousel met pictogrammen
  - Snel wisselen tussen PictoSets, lesmappen en lessen
  - Optioneel logo op keuzescherm
- Display:
  - Timer met bediening en waarschuwing-opties
  - Sleepbare lesonderdelen
  - Media-ondersteuning in Lesinhoud (links, YouTube, afbeeldingen)
  - YouTube-preview + kleine inline player in Lesbeheer
- Instellingen:
  - Display-schaal en achtergrondkleur
  - Keuzescherm-toggles
  - Lesbeheer aan/uit (basismodus)
- Import/Export:
  - Selectief importeren van onderdelen
  - Overzicht na import met succes/foutstatus

## Prestatieverbeteringen
- Code splitting toegevoegd via Vite `manualChunks`
- Icon-loading geoptimaliseerd:
  - Van volledige runtime icon library naar statische, tree-shakebare imports
  - Grote icon-chunk sterk verkleind

## UX/tekstverbeteringen
- Terminologie aangepast van "Instructie" naar "Lesinhoud"
- Uniforme lesinhoud-nummering (1 t/m 4)
- Info-paneel uitgebreid met uitleg, sneltoetsen en versie-aanduiding

## Bekende aandachtspunten
- App gebruikt lokale browseropslag; export is belangrijk voor back-up/overzetten
- Geen geautomatiseerde E2E-tests opgenomen in v1.0

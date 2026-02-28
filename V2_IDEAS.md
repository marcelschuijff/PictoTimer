# PictoTimer v2 Ideeënlijst

## 1. Stabiliteit & kwaliteit
- E2E smoke-tests voor kernflows:
  - Lesbeheer (aanmaken/bewerken/wissen)
  - PictoBeheer (set/picto bewerkingen)
  - Import/Export rondtrip
  - Fullscreen display basisbediening
- Basis regressietests voor localStorage migraties

## 2. Sneller en schaalbaarder
- Verdere lazy-loading van zware menuonderdelen
- Icon-picker optimaliseren met pagina- of viewport-lazy rendering
- Meetbare performance-monitoring (eerste load / interactietijd)

## 3. Lesinhoud verdiepen
- Betere rich content tooling:
  - Duidelijke media-toolbar per Lesinhoudblok
  - Snelle embed-assistent voor YouTube en links
- Per Lesinhoudblok optionele layout-presets

## 4. Publicatie & beheer
- Versiebeheer zichtbaar in app + changelog koppeling
- Eenvoudige update/migratie-flow voor instellingen bij nieuwe versies
- Optioneel: “diagnose-export” voor support (zonder gevoelige data)

## 5. Gebruiksgemak docent
- Snelle lesstarter-sjablonen (bijv. instructieles, werkles, toets)
- Sneltoets-overzicht als compacte overlay in app
- Extra undo/redo-dekking op alle lesbeheer-acties

## 6. Samenwerking & delen
- Deelbare `.picto` bundels per thema/vak
- Import met preview van verschillen (merge-optie)
- Optioneel: read-only presentatiemodus

## Prioriteitssuggestie
1. E2E smoke-tests + import robuustheid
2. Verdere UI-performance (lazy rendering)
3. Lesinhoud-tools en sjablonen

# Mijn recepten

Mijn persoonlijke receptenwebsite: **[recepten.tiesvandersar.nl](https://recepten.tiesvandersar.nl)**

## Functies

- Zoeken op naam en beschrijving.
- Filteren op categorie, bereidingstijd en aantal personen.
- Hoeveelheden automatisch omrekenen naar het gekozen aantal personen.
- Recepten delen via WhatsApp, e-mail of een gekopieerde link.

## Opbouw

Gebouwd met HTML, CSS en JavaScript, gehost op GitHub Pages.

- `index.html`: de pagina
- `recepten.js`: alle recepten (titel, beschrijving, categorieën, tijden, personen, ingrediënten, bereiding)
- `scripts/`: o.a. het omrekenen van hoeveelheden
- `images/`: foto's en illustraties van de gerechten
- `recipes-inbox/processed/`: het originele bronmateriaal van toegevoegde recepten

## Recept toevoegen

Voeg een object toe aan de `recipes`-array in `recepten.js` met het volgende `id`, en zet de afbeelding in `images/`. Na een push naar `main` staat het recept binnen een minuut live.

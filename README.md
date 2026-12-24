# DJ Damiano

Strona internetowa DJ-a i wodzireja weselnego: konsola DJ-ska z odtwarzaczem, planer wesela, galeria, filmy i 10 poradników dla par młodych. Zwykłe pliki HTML, bez bazy danych.

## Gdzie co jest

| Plik lub folder | Co zawiera |
| --- | --- |
| `index.html` | strona główna z planerem i formularzem |
| `konsola.js` | konsola DJ-ska i lista utworów |
| `*-wesele*.html` i pozostałe podstrony | poradniki |
| `poradnik.css`, `poradnik.js` | wygląd i narzędzia poradników |
| `img/` | zdjęcia |
| `muzyka/` | utwory do konsoli |

## Własna muzyka

Wgraj plik MP3 do folderu `muzyka` i dopisz wiersz do listy `UTWORY` na górze pliku `konsola.js`:

```js
{ plik: 'muzyka/moj-miks.mp3', tytul: 'Mój miks', styl: 'Wesele', takt: 4 },
```

Długość i tempo strona odczyta sama. Najlepiej działają utwory do 10 minut. Na publikowanie cudzych nagrań potrzebna jest zgoda właścicieli praw.

## Wersja pokazowa

Strona działa pod adresem https://pawel202685.github.io/dj-damiano/ i pod tym adresem prosi Google, żeby jej nie pokazywał w wynikach. Na dj-damiano.pl ta blokada się nie włącza.

## Przed startem

- Potwierdzić, że fotografowie i osoby na zdjęciach zgadzają się na ich użycie.
- Przeczytać poradniki, bo są napisane w imieniu DJ-a.
- Sprawdzić numer telefonu, mail i opis pakietów.

## Wgranie na dj-damiano.pl

1. Zrobić kopię obecnej strony.
2. Wgrać wszystkie pliki do głównego katalogu domeny (zwykle `public_html`).
3. Dodać stronę w Google Search Console i podać mapę `https://dj-damiano.pl/sitemap.xml`.

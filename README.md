# Das ist nicht mein Server

Browserspiel für den Netzwerktechnik-Unterricht (Berufsschule, ca. 16–20 Jahre) zum Thema **Prüfung von TLS-Serverzertifikaten**.

Die Spielenden sind der Browser und bewachen die Tür: Webseiten klopfen an und zeigen ihr Zertifikat. Annehmen oder ablehnen – und beim Ablehnen den richtigen Grund wählen.

## Starten

**Online spielen:** https://abigail14.github.io/nichmeinserver/

Lehrermodus online z. B.: https://abigail14.github.io/nichmeinserver/?day=3&seed=42

Offline: `index.html` im Browser öffnen. Eine einzige Datei, keine Installation, keine externen Bibliotheken – läuft offline.

Steuerung: <kbd>A</kbd> Annehmen · <kbd>R</kbd> Ablehnen, dann Grund <kbd>1</kbd>–<kbd>6</kbd> · <kbd>P</kbd> Punycode-Lupe · <kbd>H</kbd> <kbd>D</kbd> <kbd>T</kbd> <kbd>S</kbd> Werkzeuge · <kbd>M</kbd> Ton

## Tage

| Tag | Regel |
|---|---|
| 1 | Name: CN/SAN passt zur URL (Wildcards, Tippfehler, Subdomain-Tricks, Doppelgänger-Buchstaben) |
| 2 | Gültigkeit: Gültig ab/bis gegen das Spieldatum (Uhrzeit, Datumsformate, Schalttag) |
| 3 | Kette und Aussteller: Key IDs, Trust Store, selbstsigniert, Fälschungen |
| 4 | Sperrliste (CRL), Ticker-Eilmeldungen gelten sofort |
| 5 | Verwendungszweck (EKU): nur Serverauthentifizierung |
| 6 | Finale: alle Regeln, weniger Zeit |

Das Spiel spielt Ende Februar / Anfang März 2028 (Schaltjahr). Es zählt immer das Spieldatum, nicht das echte Datum.

## Lehrermodus (URL-Parameter)

- `index.html?day=3` – direkt zu Tag 3
- `index.html?seed=123` – reproduzierbare Runden
- `index.html?time=90` – Schichtlänge in Sekunden (z. B. für eine Demo)

Kombinierbar, z. B. `index.html?day=4&seed=42`.

## Test

```bash
node test_validate.js index.html
```

Erzeugt pro Tag 500 Besucher und prüft, dass die vom Generator beabsichtigte Lösung mit der Prüffunktion `validate()` übereinstimmt.

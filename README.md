# Das ist nicht mein Server

Browserspiel für den Netzwerktechnik-Unterricht (Berufsschule, ca. 16–20 Jahre) zum Thema **Prüfung von TLS-Serverzertifikaten**.

Die Spielenden sind der Browser und bewachen die Tür: Webseiten klopfen an und zeigen ihr Zertifikat. Annehmen oder ablehnen – und beim Ablehnen den richtigen Grund wählen.

## Starten

**Online spielen:** https://abigail14.github.io/nichmeinserver/

Lehrermodus online z. B.: https://abigail14.github.io/nichmeinserver/?day=3&seed=42

Offline: `index.html` im Browser öffnen. Eine einzige Datei, keine Installation – der Einzelspielermodus läuft komplett offline.

Steuerung: <kbd>A</kbd> Annehmen · <kbd>R</kbd> Ablehnen, dann Grund <kbd>1</kbd>–<kbd>6</kbd> · <kbd>P</kbd> Punycode-Lupe · <kbd>H</kbd> <kbd>D</kbd> <kbd>T</kbd> <kbd>S</kbd> Werkzeuge · <kbd>M</kbd> Ton

## Klassenmodus (Beamer + Handys)

Die ganze Klasse spielt gemeinsam: Das Spiel läuft am Beamer, abgestimmt wird am Handy.

1. Am Lehrer-PC https://abigail14.github.io/nichmeinserver/ öffnen (optional `?day=…`), Klassenname eintragen (z. B. 2B) und **📺 Klassenmodus** klicken.
2. Die Schüler:innen scannen den QR-Code (oder geben den 5-stelligen Code auf der Startseite ein) und tragen ihren Namen ein.
3. **Spiel starten.** Pro Webseite gibt es am Handy 7 Knöpfe: *Annehmen* oder *Ablehnen, weil …* (6 Gründe). Am Beamer laufen die Zähler live mit.
4. Die Mehrheit entscheidet, sobald alle abgestimmt haben oder die Zeit abläuft. Bei Gleichstand entscheidet die Lehrkraft per Klick. Gibt niemand eine Stimme ab, geht die Webseite (Zeitüberschreitung).
5. Nach dem Tag: **🔒 Lehrer-Auswertung** – wer hat wie oft richtig/falsch gestimmt, Einzelstimmen pro Person, CSV-Download. Vorher den Beamer einfrieren bzw. umschalten!

Bedienung am Beamer: <kbd>Leertaste</kbd> Pause · „Abstimmung beenden“ zählt sofort aus · Der 📱-Code in der Spielleiste zeigt den QR-Code erneut (für Nachzügler).

**Hinweis:** Der Klassenmodus braucht Internet. Die Handys verbinden sich per WebRTC (PeerJS, ohne Konto) direkt mit dem Beamer-PC. Manche Schul-WLANs blockieren das – bitte einmal vorab mit 1–2 Handys testen. Im Claude-Artefakt-Viewer funktioniert der Klassenmodus nicht, nur über die GitHub-Pages-Adresse.

Verliert man einen Tag (in beiden Modi), erscheint ein Artikel im *Netzkurier* über das Missgeschick der Firma.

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
- `index.html?join=ABCDE` – direkt einem Klassenraum beitreten (macht der QR-Code automatisch)

Kombinierbar, z. B. `index.html?day=4&seed=42`.

## Test

```bash
node test_validate.js index.html
```

Erzeugt pro Tag 500 Besucher und prüft, dass die vom Generator beabsichtigte Lösung mit der Prüffunktion `validate()` übereinstimmt.

## Lizenzen

Eingebettet: [PeerJS](https://github.com/peers/peerjs) 1.5.5 und [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) 1.4.4, beide MIT-Lizenz.

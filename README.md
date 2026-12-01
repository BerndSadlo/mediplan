# Medikationsplaner (PWA)

Reine Web-App ohne Server. Alle Daten bleiben im Browser des iPads. Dieses Paket enthaelt keinen persoenlichen Plan.

## Auf GitHub Pages bereitstellen
1. Auf github.com: **New repository**, Name z. B. `mediplaner`, Sichtbarkeit **Public** (Pages ist im kostenlosen Tarif nur fuer oeffentliche Repositories verfuegbar).
2. **Add file > Upload files**: diese Dateien hochladen (ZIP vorher entpacken): `index.html`, `sw.js`, `manifest.webmanifest`, `icon-180.png`, `icon-192.png`, `icon-512.png`. Mit **Commit changes** bestaetigen.
3. **Settings > Pages**: Source = *Deploy from a branch*, Branch = `main`, Ordner = `/ (root)`, **Save**.
4. Nach etwa ein bis zwei Minuten ist die App erreichbar unter `https://<DEIN-NAME>.github.io/mediplaner/`.

## Auf dem iPad einrichten
1. Die Adresse in **Safari** oeffnen, **Teilen > Zum Home-Bildschirm**. Danach immer ueber dieses Symbol starten (eigene Daten, Offline-Betrieb).
2. **Einstellungen > Sicherung > Datei waehlen**: die Startplan-Datei (`...Startplan.json`, z. B. aus der Dateien-App) auswaehlen, dann **Wiederherstellen**.
3. Packungsgroessen und Bestaende unter **Einstellungen > Medikamente** eintragen. Name und Geburtsdatum unter **Allgemein**.

## Hinweise
- Die Startplan-Datei enthaelt Medikamentendaten: nicht in das Repository hochladen.
- Regelmaessig unter **Einstellungen > Sicherung** eine Sicherung als Datei speichern (z. B. in iCloud Drive).
- Aktualisierung: geaenderte Dateien im Repository ersetzen. Die App laedt die neue Version beim naechsten Start mit Netz.

## Automatische Sicherung (verschluesselt, privates Daten-Repository)
Die App kann den Stand nach jeder Aenderung verschluesselt in ein **eigenes privates Repository** schreiben und beim Start automatisch laden.
1. Privates Repository nur fuer die Daten anlegen (nicht dieses App-Repository), z. B. `mediplan-data`.
2. Auf github.com ein **Fine-grained personal access token** erzeugen: *Only select repositories* = nur das Daten-Repository, *Repository permissions > Contents* = **Read and write**, Ablaufdatum waehlen.
3. In der App: **Einstellungen > Sicherung > Automatische Sicherung**: Repository (`besitzer/name`), Token und eine Passphrase (mind. 10 Zeichen) eintragen, **Speichern und verbinden**.
4. Token und Passphrase zusaetzlich im Passwortmanager notieren. Ohne die Passphrase sind die Daten auf GitHub nicht lesbar.

Technik: AES-GCM 256, Schluessel per PBKDF2 aus der Passphrase. Im Daten-Repository liegen nur `data.enc.json` und `photos.enc.json`. Token und Passphrase bleiben im Speicher des Geraets und sind nicht Teil der Sicherung. Weichen Geraet und GitHub beide vom zuletzt abgeglichenen Stand ab, ueberschreibt die App nichts, sondern fragt.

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

# Weiterentwicklung von XLSX Diff als JavaScript-Projekt

Dieses Repository basiert auf den vorhandenen Produktionsbundles der Version
1.8.2. Die ursprünglichen TypeScript- und SolidJS-Komponenten sowie Source Maps
sind nicht im Ausgangsarchiv enthalten. Die JS-Bundles werden direkt bearbeitet,
nicht erneut transpiliert. Die vorhandenen Dateipfade bleiben absichtlich gleich,
weil die Extension die beiden Worker und die Webview-Dateien über diese Pfade lädt.

## Start

Voraussetzungen: Node.js 22 oder neuer, npm, Git und VS Code (mindestens 1.105).

1. Das Verzeichnis in VS Code öffnen.
2. Im Terminal `npm ci` ausführen.
3. `npm run check` prüft die JavaScript-Syntax und erforderliche Dateien.
4. F5 startet den Extension Development Host. Änderungen an der Extension bzw.
   ihren Webviews erfordern in der Regel einen Neustart des Development Hosts
   (oder Developer: Reload Window im Development Host).
5. XLSX-, CSV- und YAML-Dateien öffnen, vergleichen und testweise bearbeiten,
   dabei möglichst mit Kopien statt Originaldateien arbeiten.

## Wo ändere ich was?

- `dist/extension.cjs`: Aktivierung, commands, VS-Code-Integration,
  Editor-/Diff-/Merge-Logik.
- `dist/workers/diff-load-worker.cjs`: Laden und initialer Vergleich.
- `dist/workers/diff-session-worker.cjs`: Diff-Sitzung, Änderungen und Speichern.
- `media/editor-panel.js`, `media/diff-panel.js`, `media/merge-panel.js`:
  bereits kompilierte Webview-Logik (kein JSX mehr erforderlich).
- `media/*.css`: Gestaltung.
- `package.json`, `package.nls*.json`: Manifest und Lokalisierung.
- `scripts/*.mjs`: CLI-Helfer für Git/SVN.
- `legacy-build/`: ursprüngliche Manifest-Kopie und verbliebene Build-Helfer sowie Original-Lizenzdateien,
  nur zur Dokumentation. Nicht ausführen und nicht in die VSIX verpacken.

Die JavaScript-Bundles sind formatiert, aber minifizierte Namen bleiben erhalten.
Suche nach sichtbaren UI-Texten, Befehls-IDs, CSS-Klassen oder Nachrichtenfeldern,
um die betreffenden Funktionen zu finden. Benenne Variablen nur mit
bereichsbezogenen Refactoring-Werkzeugen um; globale Ersetzungen sind riskant.
FastXLSX und YAML sind in die Laufzeit-Bundles eingebettet. Änderungen an
gemeinsamer Logik müssen gegebenenfalls in mehreren Bundles erfolgen.

## Paket erstellen

```bash
npm run package
```

Das Skript verwendet `vsce package --no-dependencies`. Der
`vscode:prepublish`-Hook prüft die vorhandenen Dateien statt TypeScript zu bauen.
Die Paketierung benötigt keine Marketplace-Anmeldung.

Die Versionsnummer ist bewusst 1.8.2 geblieben. Für eine eigene neue Ausgabe:

```bash
npm version patch --no-git-tag-version
npm run package
```

Die erzeugte VSIX lokal installieren (Dateiname entsprechend der Version):

```bash
code --install-extension xlsx-diff-1.8.2.vsix
```

Alternativ im Erweiterungsbereich von VS Code über „Install from VSIX…“.
Bei unverändertem Publisher und Namen ersetzt die VSIX die vorhandene Extension
mit derselben ID. Für eine eigene Veröffentlichung einen eigenen Publisher
und eine passende Extension-Identität wählen; die MIT- und Drittanbieterhinweise
beibehalten. Es wurde nichts im Marketplace veröffentlicht.

## Git

```bash
git init
git add .
git commit -m "Import editable JavaScript extension"
```

`dist/` und `media/` müssen im Git-Repo bleiben: Sie sind hier keine
regenerierbaren Build-Ausgaben. `node_modules/` und VSIX-Dateien werden ignoriert.
`npm run check` ist kein funktionaler End-to-End-Test in VS Code.

Die beiden MIT-Lizenzen des Ausgangsarchivs wurden in LICENSE.txt mit beiden
Copyright-Hinweisen zusammengeführt, damit vsce keinen doppelten Lizenzpfad erzeugt.

## Verifikation dieser Aufbereitung

- JavaScript-Syntax aller Laufzeitdateien und CLI-Helfer erfolgreich geprüft.
- Diff-Load-Worker mit zwei kleinen XLSX-Dateien getestet: genau eine geänderte
  Zelle korrekt erkannt.
- VSIX erfolgreich gepackt und ZIP-Inhalt überprüft.
- VSCE warnt lediglich über das nicht eingetragene Git-Repository. Das verhindert
  die lokale Paketierung nicht; beim späteren Hosting eine gültige Repository-URL
  ergänzen.
- Keine vollständige Testsuite bzw. manuelle Funktionsprüfung im VS-Code-Host.

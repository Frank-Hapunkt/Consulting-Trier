# Beratungswebsite Frank Haubenreißer

Statische, deutschsprachige Portfolio-Website (HTML5 + CSS, ein kleines Skript für die Navigation). Kein Build, kein Framework, kein Backend, keine externen Dienste, Schriften, Tracker oder Cookies.

> **Status: Entwurf. Nicht live schalten, bevor Kontakt, Impressum und Datenschutz ergänzt und geprüft sind.**

## Dateien

| Datei | Zweck |
|---|---|
| `index.html` | Startseite (Einstieg, Leistungen, Einsatzmöglichkeiten, Projekte, Profil, Vorgehen, Kontakt) |
| `impressum.html` | Impressum-Entwurf mit Platzhaltern |
| `datenschutz.html` | Datenschutz-Entwurf mit zu prüfenden Angaben |
| `assets/css/styles.css` | Gestaltung |
| `assets/js/nav.js` | Nur Menüverhalten (Seite funktioniert auch ohne) |
| `assets/img/` | Platz für ein später freigegebenes Foto |
| `.nojekyll`, `.gitignore` | GitHub-Pages-Hinweis, Ausschlussregeln |

## Lokale Vorschau

Mit Python: `py -m http.server 8000` im Projektordner, dann <http://localhost:8000/> öffnen.
Alternativ `index.html` direkt im Browser öffnen (alle Pfade sind relativ).

## Vor dem Livegang zu ergänzen und zu prüfen

- [ ] **Kontakt:** freigegebene E-Mail-Adresse in `index.html` im Abschnitt „Kontakt“ eintragen (Variante B einkommentieren, Platzhalter-Absatz entfernen). Telefonnummer nur nach Freigabe.
- [ ] **Impressum:** alle Platzhalter ersetzen, keine privaten Angaben aus dem Lebenslauf verwenden. Angaben nach [§ 5 DDG](https://www.gesetze-im-internet.de/ddg/__5.html) prüfen.
- [ ] **Datenschutz:** tatsächliches Hosting und E-Mail-Kommunikation klären, Rechtsgrundlagen, Empfänger, Speicherfristen und Betroffenenrechte rechtlich prüfen und ergänzen.
- [ ] **Zertifikate:** aktuellen PeopleCert-Status klären; bis dahin keine Gültigkeit behaupten.
- [ ] **Projekte:** Auftraggeber, Namen, Logos, Zitate und Kennzahlen nur nach Freigabe ergänzen.
- [ ] `<meta name="robots" content="noindex, nofollow">` in allen drei HTML-Dateien entfernen, wenn die Seite gefunden werden soll.
- [ ] Optional: Foto nach `assets/img/` legen und in `index.html` im Profilabschnitt einbinden (nur freigegeben).

## Veröffentlichung (erst nach ausdrücklicher Freigabe)

Alle zu veröffentlichenden Dateien liegen im Repository-Stamm. Aus `main` und `/(root)` veröffentlichen: GitHub-Repository öffnen → **Settings → Pages → Build and deployment → Deploy from a branch** → `main` und `/(root)` wählen → **Save**.
Typische Adresse: `https://<konto>.github.io/<repository>/`.

- [GitHub-Anleitung: Veröffentlichungsquelle festlegen](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [Nutzungsgrenzen für GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)

Vor dem Push prüfen, dass nur Website-Dateien im Repository liegen (Quellunterlagen und Lebenslauf sind in `.gitignore` ausgeschlossen, ersetzen aber keine Kontrolle mit `git status`).

## Redaktionelle Grundlage (Kurzfassung)

Die Inhalte beruhen ausschließlich auf den Angaben im Auftrag: vier Leistungsbereiche, vier anonymisierte Projekte (davon ein Weiterbildungsprojekt mit fiktivem Fall), Qualifikationen (Fachinformatiker für Systemintegration, M.Sc. Business Administration, B.Sc. Social Sciences, Harzburg Diplom Personal-Referent) sowie PRINCE2 Agile Practitioner (2022), ITIL 4 Strategic Leader (2023), Professional Scrum Master I (2019). Es gibt keine erfundenen Kennzahlen, Referenzen oder Erfolgsgarantien. Originalunterlagen liegen nicht im Projekt.

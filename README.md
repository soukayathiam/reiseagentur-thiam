# Reiseagentur Sabine Thiam – Website

Website von [reiseagentur-thiam.de](https://www.reiseagentur-thiam.de). React + Vite + TypeScript + Tailwind, damit das Projekt auch in Lovable bearbeitet werden kann. Gehostet auf Netlify.

## Lokal starten

```bash
npm install
npm run dev      # http://localhost:8080
npm run build    # Produktions-Build nach dist/
```

## Wo was steht

| Datei | Inhalt |
| --- | --- |
| `src/content.ts` | Kontaktdaten, Leistungen, Ablauf – hier die meisten Texte ändern |
| `src/pages/Home.tsx` | Startseite |
| `src/pages/Impressum.tsx` | Impressum (§ 5 DDG) |
| `src/pages/Datenschutz.tsx` | Datenschutzerklärung (Entwurf) |
| `src/components/ContactForm.tsx` | Anfrageformular (Netlify Forms) |
| `index.html` | Seitentitel, Beschreibung, verstecktes Formular für Netlify |

## Vor dem Livegang

- [ ] Platzhalter in `[eckigen Klammern]` ersetzen (`src/content.ts`, `src/pages/Datenschutz.tsx`)
- [ ] Leistungen in `src/content.ts` mit Sabine abstimmen
- [ ] Impressum und Datenschutz prüfen (z. B. e-recht24-Generator)
- [ ] Netlify: Form-Benachrichtigung an info@reiseagentur-thiam.de einrichten (Site configuration → Forms → Form notifications)

## Deployment

1. Repo in Netlify importieren (Add new site → Import an existing project). Build-Einstellungen kommen aus `netlify.toml`.
2. Domain: In Netlify `reiseagentur-thiam.de` und `www.reiseagentur-thiam.de` hinzufügen.
3. Bei IONOS **nur** den A-Record (`@`) und den CNAME (`www`) auf die von Netlify angezeigten Werte ändern. **Nameserver und MX-Records nicht anfassen**, sonst funktioniert die E-Mail nicht mehr.
4. Alten 1&1-Baukasten erst kündigen, wenn die neue Seite live ist.

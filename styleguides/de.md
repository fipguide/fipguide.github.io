## Zweck

Ein praxisorientierter Leitfaden für einheitliche Texte: Bindestrich/Durchkopplung, Gedankenstrich/En-Dash, genderneutrale Formulierungen, Abstände (z. B. Währung), Listen‑Punktation und technische Hinweise für Mitarbeitende.

**Standard:** neutrale Partizipialformen (z. B. „Mitarbeitende")
**Optional:** Gender‑Doppelpunkt nach Accessibility‑Prüfung (z. B. „Mitarbeiter:innen")

## Grundprinzipien

1. **Lesbarkeit** vor stilistischer Spielerei
2. **Konsistenz** über alle Publikationen hinweg
3. **Barrierefreiheit** beachten (Screen‑Reader‑Kompatibilität prüfen)

## 1. Tonalität und Ansprache

**Grundhaltung:** Freundlich und sachlich. Der Guide soll verlässlich und offiziell wirken, aber erkennbar von einer Community für die Community stammen.

- Fließtext: neutral und unpersönlich formuliert („FIP Freifahrtscheine sind gültig“)
- Hinweise und Tipps: direkte Ansprache mit „du“ ist erlaubt („Informiere dich rechtzeitig vor Fahrtantritt“)
- Nicht bestätigte Informationen klar kennzeichnen („Wir vermuten …“, „Ist noch nicht offiziell bestätigt“)
- Keine Umgangssprache, keine Ausrufezeichen, keine Wertungen („leider“ nur sparsam)

## 2. Geschlechtergerechte Sprache

**Standard (empfohlen):** Partizipialform (neutral)

- `Mitarbeitende`, `Studierende`, `Lehrende`

**Alternative (nur nach Prüfung):** Gender‑Doppelpunkt

- `Mitarbeiter:innen`, `Student:innen`

**Regeln:**

- Keine Mischung von Formen im selben Dokument
- Doppelpunkt besser für Screen‑Reader als Sternchen
- Entscheidung dokumentieren

## 3. Fachbegriffe und Schreibweisen

- Begriffe und Überschriften immer gemäß `translation.yaml` verwenden
- Eigennamen von Betreibern und Produkten in Originalschreibweise (`ŽRS`, `Navigo Easy`, `OV-pas`)
- Zugkategorien in Backticks: `ICE`, `RER`
- „FIP“ + Substantiv wird ohne Bindestrich geschrieben: `FIP Freifahrtschein`, `FIP Ticket`, `FIP Ausweis`

### Glossary

- Use "Freifahrtschein" instead of "Freifahrtsschein"

## 4. Überschriften und Struktur

- Überschriften in Satzschreibweise, kein Satzpunkt am Ende
- Ebene 2 für Hauptabschnitte, Ebene 3 für Unterabschnitte, keine Ebenen überspringen
- Reihenfolge und Titel der Abschnitte gemäß Archetype der jeweiligen Seite
- Hinweiskästen sparsam einsetzen: `warning` für Einschränkungen, `important` für wichtige Hinweise, `tip` für Empfehlungen

## 5. Listen / Aufzählungen

- Überschriften: kein Satzpunkt
- Stichwortlisten: keine Punkte am Ende
- Satzlisten: jedes Element mit Punkt abschließen
- Konsistenz: innerhalb einer Liste einheitliche Form

## 6. Links, Quellen und Fußnoten

- Linktexte beschreiben das Ziel („ŽRS Ermäßigungsübersicht“), nicht „hier“ oder „Link“
- Quellen als Fußnote direkt hinter dem Satzzeichen: `…eingestellt.[^1]`
- Fußnotentext: `Herausgeber: Titel`
- Interne Links relativ (`/operator/zrs`), externe Links mit vollständiger URL

## 7. Abkürzungen und „z. B."

- „z. B." immer mit Punkten und **mit** folgendem Leerzeichen: `z. B. Beispiel`
- Bei Zeilenumbruch: geschütztes Leerzeichen verwenden: `z. B.&nbsp;Beispiel`

## 8. Zahlen, Währung, Maßeinheiten

- Abstand zwischen Zahl und Einheit: `10 €`, `50 km` (geschütztes Leerzeichen U+00A0)
- Prozent: `10 %` (konsistent bleiben)
- Zahlenbereich: En‑Dash ohne Leerzeichen: `10–20`, `1999–2005`

## 9. Datum und Uhrzeit

- Datum: `3. September 2026` (Monat ausgeschrieben); in Tabellen Kurzform `03.09.2026`
- Uhrzeit: 24‑Stunden‑Format mit Doppelpunkt und „Uhr“: `14:30 Uhr`
- Fahrplanwechsel: `Fahrplanwechsel 2026/2027`
- Zeitraum: En‑Dash ohne Leerzeichen: `Mo–Fr`, `2026–2027`

## 10. Bindestrich und Durchkopplung

**Regel:** Abkürzung + Wort = Bindestrich, kein Leerzeichen

**Beispiele:**

- `DB‑Mitarbeitende`
- `TGV‑Verbindung`
- `Freifahrtschein‑Regel` (aber ohne Bindestrich bei FIP‑Begriffen: `FIP Freifahrtschein`)

**Hinweis:** Non‑breaking hyphen (U+2011) im CMS verwenden, um Zeilenumbruch zu vermeiden.

## 11. Striche — Bindestrich vs. Gedankenstrich

| Strich         | Zeichen | Unicode | Verwendung        | Beispiel                        |
| -------------- | ------- | ------- | ----------------- | ------------------------------- |
| Bindestrich    | `-`     | U+002D  | Zusammensetzungen | `E‑Mail`, `DB‑Mitarbeitende`    |
| En‑Dash        | `–`     | U+2013  | Bereiche          | `1999–2005`, `Hamburg–Berlin`   |
| Gedankenstrich | `–`     | U+2013  | Einschübe         | „Das Projekt – Einschub – Text“ |

**Hinweis:** Em‑Dash (—) wird im Deutschen selten verwendet.

## 12. Anführungszeichen und Apostroph

- Anführungszeichen: deutsche Form „…“ (U+201E / U+201C), verschachtelt ‚…‘
- Keine geraden Anführungszeichen `"` im Fließtext
- Apostroph: typografisch ’ (U+2019), z. B. in Eigennamen und Zitaten
- Fremdsprachige Bezeichnungen (z. B. „Toeslag / Zuschlag“) in Anführungszeichen, Produktnamen kursiv (`_Navigo Easy_`) oder unverändert

## 13. Interpunktion / Leerzeichen

- Bindestriche: keine Leerzeichen vor/nach Bindestrich (`DB‑Mitarbeitende`)
- Gedankenstriche: in DE oft mit Leerzeichen („Text – Einschub – Text“)
- Konsistenzregel festhalten (z. B. Gedankenstrich mit/ohne Leerzeichen)

## 14. Technische Hinweise

- Geschütztes Leerzeichen: U+00A0 — HTML: `&nbsp;`
- Non‑breaking hyphen: U+2011 — verhindert Zeilenumbruch am Bindestrich
- En‑Dash: U+2013 — für Bereiche und Verbindungen
- Geschützte Leerzeichen bei „z. B.“, `FIP 50`, Zahl + Einheit/Währung (`10 €`, `50 km`, `50 %`) setzt `layouts/_partials/content.html` automatisch; im Markdown reicht ein normales Leerzeichen
- CMS: Vorlagen mit non‑breaking hyphen vorgeben; Unicode‑Zeichen prüfen
- Barrierefreiheit: Screen‑Reader mit Genderzeichen testen; Dokumentation ergänzen

## 15. Beispiele — vorher → nachher

| Vorher         | Nachher                       |
| -------------- | ----------------------------- |
| DB Mitarbeiter | DB‑Mitarbeitende              |
| TGV Verbindung | TGV‑Verbindung                |
| 1999 - 2005    | 1999–2005                     |
| 10€            | 10 €                          |
| z.B.           | z. B. (mit NBSP: z. B.&nbsp;) |

## 16. Schnell‑Referenz

| Regel                | Beispiel            |
| -------------------- | ------------------- |
| Abkürzung + Wort     | `DB‑Mitarbeitende`  |
| Gender (neutral)     | `Mitarbeitende`     |
| Gender (Doppelpunkt) | `Mitarbeiter:innen` |
| Währung              | `10 €` (NBSP)       |
| „z. B."              | `z. B.&nbsp;`       |
| Zahlenbereich        | `10–20`             |

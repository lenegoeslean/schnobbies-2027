# 2027 – Schnobbies Year

Workouts und Mahlzeiten planen, abhaken und das ganze Jahr im Blick behalten. Die App läuft im Browser, lässt sich auf dem Home-Bildschirm ablegen und funktioniert danach auch offline.

## Auf GitHub veröffentlichen

1. ZIP entpacken.
2. Auf GitHub ein neues, öffentliches Repository anlegen, zum Beispiel `schnobbies-year-2027`.
3. **Add file → Upload files** wählen und alle Dateien aus dem entpackten Ordner hineinziehen. `index.html` muss direkt auf der obersten Ebene liegen.
4. **Commit changes** klicken.
5. Unter **Settings → Pages** bei „Branch“ `main` und `/ (root)` wählen und speichern.
6. Nach ein bis zwei Minuten ist die App unter `https://DEIN-NAME.github.io/schnobbies-year-2027/` erreichbar.

## Aufs iPhone holen

Die Adresse in Safari öffnen, dann **Teilen → Zum Home-Bildschirm**. Trage deine Pläne erst danach in der installierten App ein, denn Safari und die installierte App speichern getrennt.

## Die sechs Reiter

- **Heute:** was heute ansteht, zum Abhaken, dazu Wasserziel, Schritte, Progress-Foto und Notiz. Mit den Pfeilen geht es zu anderen Tagen.
- **Monat:** Workouts und Mahlzeiten des Monats als Kalender und Liste, mit Wochenvergleich und Jahresansicht.
- **Planung:** Kalender zum Vorausplanen. Einträge lassen sich wöchentlich wiederholen, Tage und Wochen kopieren. Für jede Woche gibt es eine Einkaufsliste aus den geplanten Rezepten, und freie Abende lassen sich automatisch mit eigenen Rezepten füllen.
- **Rezepte:** Gerichte mit Zutaten, Zubereitung und Kalorien speichern und beim Planen auswählen.
- **Gewicht:** eine Messung pro Woche, immer für den Sonntag, mit Verlauf und Ziel.
- **Fotos:** alle Progress-Fotos und ein Vorher-nachher-Vergleich.

## Posts

Unter **Monat** auf „Wochen-Post“ oder „Monats-Post“ tippen. Es gibt Story (1080 × 1920) und Post (1080 × 1350), immer im gewählten Design, auf Wunsch mit Progress-Foto. Das Bild entsteht auf dem Gerät.

## Workouts in den iPhone-Kalender

Unter **Planung** auf „Workouts in den iPhone-Kalender“ tippen, Zeitraum und Erinnerung wählen. Die App erzeugt eine Kalenderdatei (.ics). Es ist eine einmalige Übernahme: Spätere Änderungen in der App ändern den Kalender nicht.

## Aus lenegoeslean und 75 Hard übernehmen

Dort unter **Einstellungen** ein Backup exportieren, dann hier über das Regler-Symbol „Backup auswählen“. Die App erkennt selbst, woher die Datei kommt. Das geht beliebig oft: Schon Übernommenes wird übersprungen, und steht dasselbe Workout in beiden Apps, zählt es nur einmal. Fotos kommen nur aus 75 Hard mit, wenn dort „Backup exportieren (mit Fotos)“ gewählt wurde.

## Design

Über das Regler-Symbol oben rechts stehen neun Designs zur Wahl.

## Rezepte importieren

Im Reiter Rezepte Text einfügen oder eine Textdatei wählen. Mehrere Rezepte trennt eine Zeile mit `---`.

```
Lachs mit Ofengemüse
Kategorie: Abendessen
Portionen: 2
Zeit: 35 Minuten
Zutaten:
300 g Lachs
400 g Kartoffeln
Zubereitung:
Alles 25 Minuten bei 200 Grad backen.
```

Rezepte, die von Anfang an drin sein sollen, stehen im selben Format in `rezepte.txt`. Zeilen mit `#` am Anfang werden ignoriert. Neue Rezepte dort übernimmt die App beim nächsten Öffnen, gelöschte kommen nicht zurück.

## Kalorienschätzung

- **Workouts:** MET × 3,5 × Gewicht (kg) ÷ 200 × Minuten, je nach Sportart, Intensität und Tempo. Dieselben Richtwerte wie in Schnobbies 75 Hard Challenge.
- **Mahlzeiten und Rezepte:** aus den Zutaten, anhand einer eingebauten Tabelle mit Richtwerten (`food.js`). Ohne Mengenangabe wird eine übliche Portion angenommen. Ein selbst eingetragener Wert geht immer vor.

## Daten

Alles bleibt auf dem Gerät. Nichts wird an GitHub oder andere Server geschickt. Über das Regler-Symbol oben rechts lässt sich eine Sicherung speichern und wieder einspielen, zum Beispiel vor einem Handywechsel.

## Aktualisieren

Neue Dateien im Repository hochladen und die alten damit ersetzen. Die App holt sich die neue Version beim nächsten Öffnen mit Internet. Deine Einträge bleiben erhalten.

# Monster Wheels · 0.3

Freies 3D-Fahren im Browser. In der Garage stehen die Monstertrucks Titan und Vortex vor dem Offroad-Tor. Dreh dich zum City-Tor um, um den Neon-Renner Pulse oder das Muscle-Car Fury zu nehmen. Alle Fahrzeuge dürfen durch beide Tore.

Fahr draußen vor der Rampe zur Fahrbahnmitte. Nach der Landung führt die erste Steilkurve links herum zum Hügel und die zweite zurück zur Rampe. Durch die Lücke an der Innenseite kommst du zurück zur Garage.

## Lokal starten

Mit Node.js 22.12 oder neuer im Projektordner `npm ci` und dann `npm run dev` ausführen. Für einen statischen Build `npm run build` verwenden. Die relativen Pfade in `dist/` unterstützen das Unterverzeichnis /Monsterwheels/. Keine automatische Veröffentlichung, kein Konto oder Backend.

## Steuerung

| Aktion | Tastatur und Maus | Touch |
| --- | --- | --- |
| Laufen | WASD | Linker Stick |
| Umsehen | Mit gedrückter Maustaste ziehen | Wischen |
| Ein- und aussteigen | E oder Schaltfläche | Schaltfläche beim Fahrzeug |
| Gas, Bremsen, Rückwärtsgang | W, S | Gas, Bremse gedrückt halten |
| Lenken | A, D | Stick nach links oder rechts |
| Handbremse | Leertaste | Bremse zum Anhalten |
| Alle Fahrzeuge zurücksetzen | R | ↺ Garage |

Zum Aussteigen erst anhalten und seitlich Platz lassen. „Akku“ reduziert die Auflösung und deaktiviert dynamische Schatten.

## Entwicklungsstand

Erster spielbarer Prototyp mit eigenen geometrischen Modellen, vereinfachter Fahrphysik und Kollisionsradien. Die Stadt ist noch ohne Verkehr und die Grafik noch nicht fotorealistisch. WebGL 2 erforderlich.

## Reitstall

Über „↺ Reitstall“ startest du direkt vor den drei Boxen. Wie „↺ Garage“ setzt diese Taste alle Fahrzeuge und Tiere an ihre Startplätze zurück. Der Stall ist auch über den Platz neben der Garage erreichbar.

Geh zum Pferd, Einhorn oder Alihorn und drücke E oder tippe auf „Aufsteigen“. Mit W und S reitest du vor und zurück, mit A und D drehst du dich. Auf dem Touchscreen übernimmt der linke Stick beides. Halte zum Absteigen an und drücke erneut E oder tippe auf „Absteigen“.

Das Alihorn kann im Freien starten. Halte die Leertaste oder „↑ Fliegen“ zum Steigen gedrückt. Lass los, um die Flughöhe zu halten. Halte F oder „↓ Landen“ über freiem Gelände gedrückt, bis die Hufe den Boden erreichen. Absteigen ist erst nach der Landung möglich.

## Auswahl · Taste M

„Auswahl“ öffnet während des Spiels die drei Kategorien Stadt, Monstertrucks und Reitstall mit je zehn Modellen. Die Liste zeigt bei Tieren auch die Art an. Ziehe am Modell, um es zu drehen. Mit ✕ oder Escape geht die aktuelle Fahrt weiter.

„Losfahren“ oder „Losreiten“ setzt alle Stellplätze zurück und startet direkt im gewählten Fahrzeug oder auf dem Tier. In der Spielwelt bleiben vier Fahrzeuge und drei Tiere gleichzeitig sichtbar. Du kannst jederzeit wechseln. Die Auswahl gilt für die laufende Sitzung.

# Monster Wheels · 0.1

Freies 3D-Fahren im Browser. In der Garage stehen die Monstertrucks Titan und Vortex vor dem Offroad-Tor. Dreh dich zum City-Tor um, um den Neon-Renner Pulse oder das Muscle-Car Fury zu nehmen. Alle vier Fahrzeuge dürfen durch beide Tore.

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

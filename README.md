# Objevene bugy na backendu v uloze:

Data Driven Testy
Cílem je otestovat různé kombinace zůstatků na účtech.

CASES:
-196 000 921 Kč
298 000 123 Kč

❗ Backend vrací 500 pro extrémní hodnoty zůstatků
Pravděpodobně limit databázového typu nebo chybějící validace
Test správně odhalil chybu backendu

# Contribuire a Libretto FSL

Grazie per l'interesse! Ecco come proporre una modifica.

## Prima di iniziare

1. Cerca tra le [issue](../../issues) se il problema o l'idea esiste già.
2. Per modifiche grandi apri prima una issue, così ne parliamo.

## Come proporre una modifica

1. **Fork** della repo e **clone** in locale
2. Crea un ramo: `git checkout -b feature/nome-della-modifica`
3. Installa le dipendenze: `npm install`
4. Fai la modifica e controlla i tipi: `npx tsc --noEmit`
5. Prova l'app (`npx expo start`) e, se tocchi il PDF, controlla che l'aspetto resti fedele al modello
6. Commit con messaggi chiari, ad esempio `Aggiunge: esportazione per classe`
7. `git push` e apri una **Pull Request** descrivendo cosa cambia e perché

## Linee guida

- Il testo dell'interfaccia è in **italiano**, con frasi brevi e verbi chiari.
- Il PDF deve restare identico al modello cartaceo: colonne, righe per pagina e numerazione.
- Non inserire chiavi di firma, password o dati personali. `keystore.properties` e `*.keystore` restano fuori dalla repo.
- Una pull request, un argomento.

## Segnalare un problema

Usa il modello adatto nelle [issue](../../issues) e indica modello del telefono, versione di Android o iOS e i passaggi per riprodurre il problema.

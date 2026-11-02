# Libretto FSL

App nativa per Android e iOS (Expo / React Native, **non Capacitor**: nessuna WebView, componenti nativi)
per compilare il "Registro dello studente delle ore FSL e Orientamento" e produrre il PDF identico al libretto cartaceo.

## Cosa copre del libretto
| Parte del libretto | Nell'app |
|---|---|
| Frontespizio: Istituto, Classe, Sezione, Studente, Anno scolastico (da/a), E-mail, Telefono, Docente tutor | Scheda **Frontespizio** |
| Registro (13 righe/pagina): Data, Motivazione / Luogo / Ente ospitante, Tipologia (Orientamento / FSL), Ore effettuate, Ore registrate, Firma | Scheda **Registro**; nella colonna Firma il PDF stampa i due timbri (firma autografa sostituita a mezzo stampa + “Firma dello studente”), la firma si appone a mano sulla stampa |
| Complessivo ore: Orientamento / FSL × Terza, Quarta, Quinta, Totale | Scheda **Riepilogo** (calcolato su tutti gli anni inseriti) |
| Laboratori / Enti ospitanti dell'anno e monte ore (24 caselle, 2 colonne) | Scheda **Riepilogo** (calcolato dalle ore FSL per ente) |
| Legenda | Pagina finale del PDF |
| Numeri di pagina | Solo fronte: sempre a destra. Fronte-retro: dispari a destra, pari a sinistra (con pagina bianca dietro la copertina) |

Un "libretto" = un anno scolastico; si possono tenere Terza, Quarta e Quinta nella stessa app.

## Avvio
```bash
npm install
npx expo start          # prova su telefono con l'app Expo Go
```

## APK release (senza EAS)
Prerequisiti: **JDK 17+**, **Android SDK** (basta Android Studio) e Node.js.

```bash
./build-apk.sh        # Linux / macOS
build-apk.bat         # Windows
```
Lo script crea la chiave di firma `libretto-release.keystore` (solo la prima volta), lancia
`./gradlew assembleRelease` nella cartella `android/` e ti lascia **`Libretto-FSL.apk`** nella radice del progetto.
**Conserva keystore e `keystore.properties`**: servono per firmare gli aggiornamenti futuri.

Equivalente a mano: `cd android && ./gradlew assembleRelease` (l'APK è in `android/app/build/outputs/apk/release/`).
Se non esiste `keystore.properties` la release viene firmata con la chiave di debug: si installa sul telefono ma non è adatta al Play Store.
Per il Play Store usa `./gradlew bundleRelease` (file `.aab`).

Se modifichi `app.json` o le icone, rigenera la parte nativa con `npx expo prebuild --platform android --clean`:
la firma release e le ABI sono gestite dal plugin `plugins/withReleaseSigning.js`, quindi non si perde nulla.

iOS: `npx expo prebuild --platform ios`, poi apri `ios/LibrettoFSL.xcworkspace` in Xcode (serve un Mac e un account Apple Developer).

## Widget per la schermata home
Mostra le **ore totali** dell'anno in corso, le ore **Orientamento** e **FSL**, anno e classe. Si aggiorna da solo a ogni modifica nell'app.
- **Android** (`modules/libretto-widget`): widget nativo in Kotlin, ridimensionabile (3×2 celle di base). Aggiungilo da *tieni premuto sulla home → Widget → Libretto FSL*. Il tocco apre l'app, il pulsante **+** apre direttamente "Nuova registrazione".
- **iOS** (`src/widget/LibrettoWidget.ios.tsx`, via `expo-widgets`): widget piccolo e medio; il tocco apre "Nuova registrazione". Nasce con la build iOS (Xcode); gruppo app `group.it.librettofsl.app`.
- Collegamento profondo `librettofsl://nuova` per entrambi.
- `expo-widgets` e `@expo/ui` servono solo a iOS e sono esclusi dalla build Android (`package.json` → `expo.autolinking.android.exclude`), così l'APK resta leggero.

## Font
Titillium Web (SIL OFL): nell'app via `@expo-google-fonts/titillium-web`, nel PDF incorporato in `src/fontData.ts` (sottoinsieme latino).

## Logo
`branding/logo.svg` (sorgente) e `branding/logo-1024.png`. Le icone dell'app sono in `assets/`.

## Struttura
- `src/store.ts` dati, salvataggio locale (AsyncStorage), calcoli di riepilogo
- `src/pdf.ts` generazione del PDF (A4 orizzontale) fedele al modello
- `src/screens/` schermate, 

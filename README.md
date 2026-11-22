<div align="center">

<img src="branding/logo-1024.png" alt="Logo Libretto FSL" width="120">

# Libretto FSL

### Il registro delle ore FSL e Orientamento, sempre in tasca

**Semplice** | **Fedele al libretto** | **Open source**

![Android](https://img.shields.io/badge/Android-7.0%2B-3DDC84?style=for-the-badge&logo=android&logoColor=white)
![iOS](https://img.shields.io/badge/iOS-da%20sorgente-000000?style=for-the-badge&logo=apple&logoColor=white)
![Expo](https://img.shields.io/badge/Expo-58-1B1F23?style=for-the-badge&logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React%20Native-0.88-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)

![Dati](https://img.shields.io/badge/dati-solo%20sul%20dispositivo-12805C?style=flat-square)
![Account](https://img.shields.io/badge/account-non%20richiesto-12805C?style=flat-square)
![Pubblicità](https://img.shields.io/badge/pubblicit%C3%A0-nessuna-12805C?style=flat-square)

---

[**Scarica l'APK**](../../releases/latest) | [**Segnala un problema**](../../issues) | [**Contribuisci**](CONTRIBUTING.md) | [**Novità**](CHANGELOG.md)

</div>

---

## Cos'è

**Libretto FSL** è un'app per studenti delle scuole superiori che sostituisce la compilazione a mano del *Registro dello studente delle ore FSL e Orientamento*.

Registri ogni attività dal telefono e, quando serve, l'app crea il **PDF del libretto**, identico al modello cartaceo della scuola, pronto da stampare e da firmare.

- registri le ore di **Formazione Scuola Lavoro** e di **Orientamento**
- vedi i totali per **Terza, Quarta e Quinta** senza fare conti
- stampi il libretto con **numeri di pagina** corretti per solo fronte o fronte-retro
- controlli le ore dalla **schermata home** con il widget

Il tutto **senza account e senza internet**: i dati restano sul tuo telefono.

---

## Funzionalità

- 📒 **Registro a righe** — data, motivazione/luogo, ente, tipologia, ore effettuate e ore registrate; le righe sono raggruppate in pagine da 13, come sul cartaceo
- 🪪 **Frontespizio** — istituto, classe, sezione, studente, anno scolastico, contatti e docente tutor
- 📊 **Riepilogo automatico** — Orientamento e FSL per Terza, Quarta e Quinta, e monte ore di ogni laboratorio o ente ospitante
- 🗂️ **Più anni scolastici** — un libretto per anno, con i dati della scuola riportati in automatico
- 🖨️ **PDF fedele al modello** — A4 orizzontale, stesso layout, stessa impaginazione, font Titillium Web incorporato
- ✍️ **Firma a scelta** — stampi il timbro «firma autografa sostituita a mezzo stampa ai sensi dell'art. 3 comma 2 del d.lgs. 39/93» su ogni riga, oppure lasci vuota la colonna e firmi a mano una riga alla volta
- 🔢 **Numerazione per la stampa** — solo fronte (sempre a destra) oppure fronte-retro (dispari a destra, pari a sinistra)
- 🧩 **Widget per la home** — ore totali, Orientamento e FSL; su Android il pulsante **+** apre la nuova registrazione
- 🔒 **Privacy** — nessun server, nessun tracciamento, nessuna pubblicità

---

## Cosa copre del libretto

| Parte del libretto | Nell'app |
| --- | --- |
| **Frontespizio**: Istituto, Classe, Sezione, Studente, Anno scolastico, E-mail, Telefono, Docente tutor | Scheda **Frontespizio** |
| **Registro**: Data, Motivazione / Luogo / Ente ospitante, Tipologia, Ore effettuate, Ore registrate, Firma | Scheda **Registro** e modulo di inserimento |
| **Complessivo delle ore effettuate**: Orientamento e FSL per Terza, Quarta, Quinta e Totale | Scheda **Riepilogo**, calcolato su tutti gli anni inseriti |
| **Laboratori / Enti ospitanti** dell'anno e monte ore | Scheda **Riepilogo**, ricavato dalle ore FSL |
| **Legenda** | Ultima pagina del PDF |

---

## Screenshot

<div align="center">

| Copertina | Registro | Riepilogo |
| :---: | :---: | :---: |
| <img src="screenshots/copertina.jpg" width="280" alt="Copertina del libretto"> | <img src="screenshots/registro.jpg" width="280" alt="Pagina del registro con il timbro di firma"> | <img src="screenshots/riepilogo.jpg" width="280" alt="Legenda, riepilogo e laboratori"> |

*Pagine del PDF generato dall'app (dati di esempio).*

</div>

---

## Installazione

### Requisiti

| Componente | Minimo |
| --- | --- |
| **Android** | 7.0 (API 24) o superiore |
| **iOS** | si compila dal codice sorgente (vedi [Sviluppo](#sviluppo)) |

### Download

| Piattaforma | Come ottenerla |
| --- | --- |
| **Android** | [Scarica `Libretto-FSL.apk`](../../releases/latest) dalle Release |
| **iOS** | Compila dal codice sorgente con Xcode (serve un Mac) |

### Installare l'APK su Android

```
1. Scarica Libretto-FSL.apk sul telefono
2. Aprilo dalle notifiche o dalla cartella Download
3. Se richiesto, consenti l'installazione da questa origine
4. Tocca "Installa" e apri Libretto FSL
```

> **Aggiornamenti:** installa la nuova versione sopra la precedente. Funziona solo se l'APK è firmato con la stessa chiave.

---

## Guida rapida

| Passo | Cosa fare |
| --- | --- |
| **1. Frontespizio** | Apri la scheda **Frontespizio** e inserisci i tuoi dati, la classe e il docente tutor. |
| **2. Registra** | Nella scheda **Registro** tocca **+ Nuova**: scegli FSL o Orientamento, la data, l'ente e le ore. |
| **3. Controlla** | La scheda **Riepilogo** mostra i totali per classe e le ore di ogni ente. |
| **4. Stampa** | Nella scheda **PDF** scegli solo fronte o fronte-retro e se stampare il **timbro** di firma oppure firmare **a mano** ogni riga, poi crea il PDF e condividilo o stampalo. |

---

## Architettura

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         SCHERMATE (React Native)                        │
│   Registro    Riepilogo    Frontespizio    PDF    Modulo registrazione  │
└─────────────┬───────────────────────────────────────────┬───────────────┘
              │                                           │
┌─────────────▼─────────────────┐       ┌─────────────────▼───────────────┐
│       DATI E CALCOLI          │       │              PDF                │
│  store.ts  (AsyncStorage)     │       │  pdf.ts: HTML A4 come il        │
│  totali per classe, enti      │       │  modello, font incorporato,     │
│  anni scolastici              │       │  timbri  →  expo-print          │
└─────────────┬─────────────────┘       └─────────────────────────────────┘
              │ riepilogo ad ogni modifica
┌─────────────▼───────────────────────────────────────────────────────────┐
│                       WIDGET DELLA SCHERMATA HOME                       │
│  Android: modulo Kotlin (RemoteViews)      iOS: expo-widgets (SwiftUI)  │
└─────────────────────────────────────────────────────────────────────────┘
```

L'app è **nativa**: React Native compila componenti Android e iOS reali, senza WebView.

---

## Sviluppo

### Prerequisiti

```
Node.js (LTS)         ─────  Dipendenze e Expo
JDK 17                ─────  Build Android
Android Studio        ─────  SDK Android
Xcode (solo Mac)      ─────  Build iOS
```

### Avvio in sviluppo

```
git clone <indirizzo-della-repo>
cd libretto-fsl
npm install
npx expo start
```

### APK release

```
./build-apk.sh        # Linux e macOS
build-apk.bat         # Windows
```

Lo script trova l'SDK, crea la chiave di firma `libretto-release.keystore` (solo la prima volta), esegue `./gradlew assembleRelease` e lascia **`Libretto-FSL.apk`** nella cartella del progetto.

> **Conserva `libretto-release.keystore` e `keystore.properties`**: servono per firmare gli aggiornamenti. Non pubblicarli mai (sono già nel `.gitignore`).

A mano: `cd android && ./gradlew assembleRelease` → `android/app/build/outputs/apk/release/app-release.apk`. Per il Play Store usa `./gradlew bundleRelease`.

### iOS

```
npx expo prebuild --platform ios
```

Poi apri `ios/LibrettoFSL.xcworkspace` in Xcode. Servono un Mac e un account Apple Developer.

### Struttura del progetto

```
libretto-fsl/
│
├── App.tsx                          # Schede, caricamento dati, collegamenti dai widget
├── src/
│   ├── store.ts                     # Salvataggio, totali, laboratori/enti
│   ├── pdf.ts                       # Generazione del PDF fedele al modello
│   ├── types.ts                     # Modello dati
│   ├── screens/                     # Registro, Riepilogo, Frontespizio, PDF, modulo
│   ├── widget/                      # Riepilogo per i widget e widget iOS
│   └── fontData.ts                  # Titillium Web incorporato nel PDF
│
├── modules/libretto-widget/         # Widget Android (Kotlin, RemoteViews)
├── plugins/withReleaseSigning.js    # Firma release e ABI, valido anche con prebuild --clean
├── android/                         # Progetto Android con gradlew
│
├── branding/                        # Logo (SVG e PNG)
├── screenshots/                     # Immagini del README
├── build-apk.sh / build-apk.bat     # Build dell'APK release
└── README.md                        # Questo file
```

### Stack tecnologico

| Componente | Tecnologia |
| --- | --- |
| Linguaggio | TypeScript, Kotlin (widget Android) |
| Framework | Expo 58, React Native 0.88, React 19 |
| Dati | AsyncStorage, salvataggio locale |
| PDF | `expo-print`, `expo-sharing` |
| Widget | Modulo Kotlin su Android, `expo-widgets` su iOS |
| Grafica | `react-native-svg`, font Titillium Web (SIL OFL) |

---

## Contribuire

Ogni contributo è benvenuto. Leggi le [linee guida](CONTRIBUTING.md) prima di aprire una pull request.

| Area | Descrizione |
| --- | --- |
| **Bug** | Correggi i problemi segnalati nelle [issue](../../issues) |
| **Modelli** | Adatta il PDF al libretto della tua scuola |
| **Funzionalità** | Proponi o realizza nuove idee |
| **Test** | Prova l'app su più dispositivi e versioni di Android o iOS |
| **Documentazione** | Migliora il README e le guide |

---

## Supporto

- **Problemi e richieste**: apri una [issue](../../issues) scegliendo il modello adatto
- **Novità**: leggi il [registro delle modifiche](CHANGELOG.md)

---

<div align="center">

<img src="branding/logo-1024.png" alt="Libretto FSL" width="64">

**Libretto FSL** — le tue ore, sempre in ordine

[Release](../../releases) • [Issue](../../issues) • [Contribuisci](CONTRIBUTING.md)

**Se Libretto FSL ti è utile, lascia una stella alla repo!**

</div>

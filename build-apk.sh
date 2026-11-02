#!/usr/bin/env bash
# Crea l'APK release firmato di Libretto FSL (Linux / macOS). Richiede JDK 17+ e Android SDK.
set -euo pipefail
cd "$(dirname "$0")"
ROOT="$(pwd)"

command -v java >/dev/null   || { echo "Manca Java (JDK 17 o superiore)."; exit 1; }
command -v keytool >/dev/null || { echo "Manca keytool (installa un JDK completo)."; exit 1; }
SDK="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-}}"
if [ -z "$SDK" ]; then
  for d in "$HOME/Android/Sdk" "$HOME/Library/Android/sdk"; do [ -d "$d" ] && SDK="$d"; done
fi
[ -n "$SDK" ] || { echo "Android SDK non trovato: installa Android Studio o imposta ANDROID_HOME."; exit 1; }

[ -d node_modules ] || npm install
[ -d android ] || npx expo prebuild --platform android --no-install
echo "sdk.dir=$SDK" > android/local.properties

if [ ! -f keystore.properties ]; then
  PASS="$(LC_ALL=C tr -dc 'A-Za-z0-9' </dev/urandom | head -c 20)"
  echo ">> Genero la chiave di firma (libretto-release.keystore). CONSERVALA: serve per gli aggiornamenti."
  keytool -genkeypair -v -storetype PKCS12 -keystore "$ROOT/libretto-release.keystore" -alias libretto \
    -keyalg RSA -keysize 2048 -validity 10000 -storepass "$PASS" -keypass "$PASS" \
    -dname "CN=Libretto FSL, O=Libretto FSL, C=IT"
  cat > keystore.properties <<PROPS
storeFile=$ROOT/libretto-release.keystore
storePassword=$PASS
keyAlias=libretto
keyPassword=$PASS
PROPS
fi

( cd android && chmod +x gradlew && ./gradlew assembleRelease )
cp android/app/build/outputs/apk/release/app-release.apk ./Libretto-FSL.apk
echo
echo "FATTO: $ROOT/Libretto-FSL.apk"

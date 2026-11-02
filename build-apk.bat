@echo off
rem Crea l'APK release firmato di Libretto FSL (Windows). Richiede JDK 17+ e Android SDK.
setlocal enabledelayedexpansion
cd /d "%~dp0"
set "ROOT=%CD:\=/%"

where java >nul 2>nul || (echo Manca Java JDK 17 o superiore. & exit /b 1)
where keytool >nul 2>nul || (echo Manca keytool, installa un JDK completo. & exit /b 1)
set "SDK=%ANDROID_HOME%"
if "%SDK%"=="" set "SDK=%ANDROID_SDK_ROOT%"
if "%SDK%"=="" if exist "%LOCALAPPDATA%\Android\Sdk" set "SDK=%LOCALAPPDATA%\Android\Sdk"
if "%SDK%"=="" (echo Android SDK non trovato: installa Android Studio o imposta ANDROID_HOME. & exit /b 1)
set "SDK=%SDK:\=/%"

if not exist node_modules call npm install || exit /b 1
if not exist android call npx expo prebuild --platform android --no-install || exit /b 1
echo sdk.dir=%SDK%> android\local.properties

if not exist keystore.properties (
  for /f %%P in ('powershell -NoProfile -Command "-join ((48..57)+(65..90)+(97..122) | Get-Random -Count 20 | %%{[char]$_})"') do set "PASS=%%P"
  echo ^>^> Genero la chiave di firma libretto-release.keystore. CONSERVALA: serve per gli aggiornamenti.
  keytool -genkeypair -v -storetype PKCS12 -keystore libretto-release.keystore -alias libretto -keyalg RSA -keysize 2048 -validity 10000 -storepass !PASS! -keypass !PASS! -dname "CN=Libretto FSL, O=Libretto FSL, C=IT" || exit /b 1
  (
    echo storeFile=%ROOT%/libretto-release.keystore
    echo storePassword=!PASS!
    echo keyAlias=libretto
    echo keyPassword=!PASS!
  ) > keystore.properties
)

pushd android
call gradlew.bat assembleRelease || (popd & exit /b 1)
popd
copy /y android\app\build\outputs\apk\release\app-release.apk Libretto-FSL.apk >nul
echo.
echo FATTO: Libretto-FSL.apk

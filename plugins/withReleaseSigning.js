// Config plugin: firma release da keystore.properties + solo ABI ARM, così `expo prebuild --clean` non perde nulla.
const { withAppBuildGradle, withGradleProperties } = require('expo/config-plugins');

const SIGNING = `    // Firma release: legge ../keystore.properties (creato da build-apk.sh / build-apk.bat)
    def keystoreProps = new Properties()
    def keystoreFile = rootProject.file('../keystore.properties')
    if (keystoreFile.exists()) { keystoreFile.withInputStream { keystoreProps.load(it) } }
    signingConfigs {
        if (keystoreProps['storeFile']) {
            release {
                storeFile file(keystoreProps['storeFile'])
                storePassword keystoreProps['storePassword']
                keyAlias keystoreProps['keyAlias']
                keyPassword keystoreProps['keyPassword']
            }
        }
        debug {`;

module.exports = (config) => {
  config = withAppBuildGradle(config, (c) => {
    let s = c.modResults.contents;
    if (!s.includes('keystore.properties')) {
      if (!s.includes('    signingConfigs {\n        debug {')) throw new Error('withReleaseSigning: blocco signingConfigs non trovato');
      s = s.replace('    signingConfigs {\n        debug {', SIGNING);
      s = s.replace(/(release \{\s*\n)(\s*\/\/ Caution[^\n]*\n\s*\/\/ see[^\n]*\n)?(\s*)signingConfig signingConfigs\.debug/,
        "$1$3signingConfig keystoreProps['storeFile'] ? signingConfigs.release : signingConfigs.debug");
    }
    c.modResults.contents = s;
    return c;
  });
  config = withGradleProperties(config, (c) => {
    const p = c.modResults.find((x) => x.type === 'property' && x.key === 'reactNativeArchitectures');
    if (p) p.value = 'armeabi-v7a,arm64-v8a';
    return c;
  });
  return config;
};

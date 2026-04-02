# Eglenceli Cerceveler - Cocuklar Icin Fotograf Uygulamasi

5 yas ve ustu cocuklar icin eglenceli fotograf cercevesi ve filtre uygulamasi.

## Ozellikler

- 📷 Kameradan fotograf cekme veya galeriden secme
- 🖼️ 8 eglenceli cerceve: Yildizlar, Kalpler, Gokkusagi, Hayvanlar, Cicekler, Prenses, Uzay, Deniz
- 🎨 10 renk filtresi: Sicak, Serin, Pembe, Eski, Yesil, Mor, Altin, Gunbatimi, Okyanus
- 💾 Cerceveli fotografi galeriye kaydetme
- 🎯 Cocuk dostu buyuk butonlar ve renkli arayuz

## Kurulum

```bash
cd kids-photo-app
npm install
node scripts/generate-assets.js
```

## Calistirma (Gelistirme)

```bash
npx expo start
```

Expo Go uygulamasini telefonunuza yukleyip QR kodu okutun.

## APK Olusturma (Android)

### Yontem 1: EAS Build (Onerilen)

```bash
npx eas login
npx eas build --platform android --profile preview
```

Build tamamlaninca APK indirme linki verilecek.

### Yontem 2: Lokal Build

```bash
npx expo prebuild --platform android
cd android
./gradlew assembleRelease
```

APK dosyasi: `android/app/build/outputs/apk/release/app-release.apk`

## Asset Dosyalari

`assets/` klasorundeki dosyalari gercek ikonlarla degistirin:
- `icon.png` - 1024x1024 uygulama ikonu
- `adaptive-icon.png` - 1024x1024 Android adaptive icon
- `splash.png` - 1284x2778 acilis ekrani
- `favicon.png` - 48x48 web favicon

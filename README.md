{
  "name": "altinova-resmi",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "mkdir -p www && echo '<html><body></body></html>' > www/index.html"
  },
  "dependencies": {
    "@capacitor/core": "^6.2.0",
    "@capacitor/android": "^6.2.0"
  },
  "devDependencies": {
    "@capacitor/cli": "^6.2.0"
  }
}
name: AltınOva APK

on:
  workflow_dispatch:
  push:
    branches:
      - main

jobs:
  build:
    runs-on: ubuntu-latest

    steps:
      - name: Depoyu indir
        uses: actions/checkout@v4

      - name: Node.js kur
        uses: actions/setup-node@v4
        with:
          node-version: 20

      - name: Java kur
        uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: 17

      - name: Paketleri kur
        run: npm install

      - name: Web dosyalarını hazırla
        run: npm run build

      - name: Android projesini oluştur
        run: |
          npx cap add android
          npx cap sync android

      - name: APK oluştur
        run: |
          cd android
          chmod +x gradlew
          ./gradlew assembleDebug

      - name: APK dosyasını yükle
        uses: actions/upload-artifact@v4
        with:
          name: AltinOva-Resmi-APK
          path: android/app/build/outputs/apk/debug/app-debug.apk
YAML

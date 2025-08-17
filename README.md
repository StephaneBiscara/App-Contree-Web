# Contrée — PWA (React + Vite, TS)

Compteur de points Contrée, offline-first, PWA installable. UI glassmorphism dark.

## Démarrage
```bash
npm install
npm run dev
npm run build && npm run preview
npm test
```

## PWA
- vite-plugin-pwa (registerType:autoUpdate)
- Manifest sombre, icônes 192/512.

## APK rapide (Capacitor)
```bash
npm i @capacitor/core @capacitor/cli @capacitor/android
npx cap init contree com.example.contree
npm run build
npx cap add android
npx cap copy
npx cap open android
```

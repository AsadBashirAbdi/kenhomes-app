# KenHomes App - React Native Prototyp

En interaktiv prototyp av KenHomes-appen baserad på AVY-appens struktur och funktionalitet.

## 📱 Om Appen

KenHomes är en digital boendeassistent som hjälper hyresgäster att hantera sitt boende. Appen är byggd som en React Native-prototyp baserad på en komplett analys av AVY-appen.

### ✨ Funktioner

- **Hemskärm**: Översikt över alla huvudfunktioner
- **Anslagstavla**: Meddelanden från fastighetsförvaltning
- **Fakturor**: Hantering av hyror och betalningar
- **Mer**: Inställningar och användarinformation

### 🎨 Design & Branding

- **Primärfärg**: #1E3233 (Dark Teal)
- **Sekundärfärg**: #FFD700 (Gold)
- **Responsiv design**: Anpassar sig till olika skärmstorlekar
- **Material Design**: Moderna UI-komponenter

## 🚀 Installation & Körning

### Förutsättningar

- Node.js (v18 eller senare)
- npm eller yarn
- Android Studio med emulator ELLER fysisk Android-enhet
- Expo CLI (valfritt för enklare utveckling)

### Steg-för-steg installation

1. **Klona projektet**
   ```bash
   cd KenHomesApp
   ```

2. **Installera dependencies**
   ```bash
   npm install
   ```

3. **Starta utvecklingsservern**
   ```bash
   # För Expo (rekommenderat för utveckling)
   npx expo start
   
   # ELLER för React Native CLI
   npx react-native start
   ```

4. **Kör på Android**
   ```bash
   # Kontrollera att emulator körs
   adb devices
   
   # Starta appen på Android
   npm run android
   # ELLER
   npx react-native run-android
   ```

### 📱 Testning på Emulator

Appen är optimerad för Android emulator `emulator-5554`. Se till att:

1. Android emulator körs
2. USB debugging är aktiverat (för fysisk enhet)
3. Utvecklingsservern är startad

## 📁 Projektstruktur

```
KenHomesApp/
├── src/
│   ├── components/          # Återanvändbara UI-komponenter
│   │   ├── FeatureCard.tsx
│   │   └── KenHomesHeader.tsx
│   ├── navigation/          # Navigation setup
│   │   └── AppNavigator.tsx
│   ├── screens/            # Skärmkomponenter
│   │   ├── HomeScreen.tsx
│   │   ├── AnslagstavlaScreen.tsx
│   │   ├── MessageDetailScreen.tsx
│   │   ├── FakturorScreen.tsx
│   │   └── MerScreen.tsx
│   ├── styles/             # Design system
│   │   ├── colors.ts
│   │   └── dimensions.ts
│   └── utils/              # Utilities och data
│       └── avyData.ts
├── docs/                   # Dokumentation
├── android/                # Android-specifik konfiguration
├── ios/                    # iOS-specifik konfiguration (framtida)
└── README.md
```

## 🎯 Baserat på AVY-app Analys

Denna prototyp är baserad på en komplett crawling och analys av AVY-appen:

### Extraherade Data
- **3 unika skärmar** analyserade
- **98 UI-element** katalogiserade
- **Navigation och flöden** kartlagda
- **Design patterns** identifierade

### Implementerade Funktioner
- Hemskärm med huvudfunktioner
- Anslagstavla med meddelanden
- Navigation mellan skärmar
- Responsiv layout baserad på originaldata

## 🛠 Utveckling

### Teknologier
- **React Native** 0.74.0
- **TypeScript** för typsäkerhet
- **React Navigation** för navigering
- **Expo** för utvecklingsverktyg
- **Vector Icons** för ikoner

### Design System
- Modulära stilar i `src/styles/`
- Responsiva dimensioner
- KENHOMES brandprofil
- Tillgänglighetsoptimerad

## 🔧 Anpassning

### Färger
Uppdatera färger i `src/styles/colors.ts`:
```typescript
export const Colors = {
  primary: '#1E3233',    // Huvudfärg
  secondary: '#FFD700',  // Accentfärg
  // ...
};
```

### Layout
Anpassa dimensioner i `src/styles/dimensions.ts`:
```typescript
export const Layout = {
  // Responsiva inställningar
};
```

## 📚 Dokumentation

Se `docs/KENHOMES_UI_BLUEPRINT.pdf` för:
- Komplett navigationskarta
- UI-komponent hierarki
- Design specifikationer
- Förbättringsförslag

## 🐛 Felsökning

### Vanliga problem

1. **Metro bundler fel**
   ```bash
   npx react-native start --reset-cache
   ```

2. **Android build fel**
   ```bash
   cd android && ./gradlew clean && cd ..
   npm run android
   ```

3. **Dependencies problem**
   ```bash
   rm -rf node_modules
   npm install
   ```

## 🚀 Deployment

### För produktion
1. Generera signed APK
2. Optimera assets
3. Konfigurera release builds

### Expo alternatativ
```bash
npx expo build:android
```

## 👥 Utvecklingsteam

Utvecklad som prototyp baserad på AVY-app crawling och analys.

## 📄 Licens

Prototyp för utvärdering och utveckling.

---

**Status**: ✅ Funktionell prototyp redo för testning
**Version**: 1.0.0
**Senast uppdaterad**: 2025-08-12

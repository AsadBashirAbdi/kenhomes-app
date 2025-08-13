# 🏠 KenHomes - Complete AVY Boende Clone

**KenHomes** är en fullständig klon av AVY:s Boende-app, byggd med React Native, Expo och TypeScript. Appen innehåller alla moduler och funktioner från originalappen med KENHOMES branding.

## ✅ Implementerade Moduler

### 📱 **Huvudfunktioner**
- **📢 Anslagstavla** - Meddelanden från hyresvärden med detaljer och bilagor
- **📅 Bokning** - Boka gemensamma resurser (tvättstuga, bastu, lokaler)
- **📚 Bibliotek** - Dokument och filer med nedladdning
- **💰 Fakturor** - Se och betala fakturor med detaljerad specifikation
- **👥 Community** - Forum för kommunikation mellan grannar
- **🏠 Mitt hem** - Kontraktsinformation och serviceärenden
- **🎁 För ditt hem** - Erbjudanden (försäkringar, bredband, etc.)

### 🎨 **Design & UX**
- **KENHOMES Branding**: Primär #1E3233, Sekundär #FFD700
- **Interaktiv feedback**: Röd ram (#fd2d00) vid tryck/focus/hover
- **Responsiv design** för iOS och Android
- **Anpassad logotyp** i header
- **Modern UI** med shadows, rounded corners och smooth animations

### 🛠 **Teknisk Stack**
- **React Native** med Expo SDK
- **TypeScript** för typsäkerhet
- **React Navigation** (Tab + Stack navigatorer)
- **Custom hooks** för datahantering
- **JSON mock-data** för alla moduler
- **Automatisk emulator-startup** via `run.command`

## 🚀 Installation & Körning

### **Förutsättningar**
- Node.js 18+
- Android Studio (för Android-emulator)
- Xcode (för iOS-simulator, endast Mac)

### **Steg 1: Installation**
```bash
npm install
```

### **Steg 2: Starta appen**

#### **Automatiskt (rekommenderat):**
```bash
# Dubbelklicka på run.command eller:
./run.command
```
Detta startar automatiskt:
- Android-emulator (Pixel_7)
- Installerar dependencies
- Rensar cache
- Öppnar appen i emulatorn

#### **Manuellt:**
```bash
# Starta Android-emulator först, sedan:
npx expo start --android

# Eller för iOS:
npx expo start --ios

# Eller för webb:
npx expo start --web
```

### **Steg 3: Testa på telefon**
1. Installera **Expo Go** från App Store/Google Play
2. Kör `npx expo start`
3. Scanna QR-koden med Expo Go

## 📁 Projektstruktur

```
KenHomesApp/
├── src/
│   ├── components/          # UI-komponenter
│   │   ├── FeatureCard.tsx  # Huvudmodul-kort
│   │   └── OfferCard.tsx    # Erbjudande-kort
│   ├── screens/             # Alla skärmar
│   │   ├── HomeScreen.tsx   # Huvudskärm
│   │   ├── NoticesScreen.tsx
│   │   ├── InvoicesScreen.tsx
│   │   └── ...
│   ├── navigation/          # React Navigation
│   │   └── AppNavigator.tsx
│   ├── data/               # Mock JSON-data
│   │   ├── notices.json
│   │   ├── invoices.json
│   │   └── ...
│   ├── hooks/              # Custom hooks
│   │   └── useData.ts
│   └── styles/             # Tema och färger
│       └── theme.ts
├── assets/
│   └── branding/           # Logotyp
│       └── kenhomes_logo.png
├── run.command            # Automatisk startskript
└── README.md
```

## 🎯 Funktioner & Demo

### **Interaktivitet**
- ✅ **Klickbara kort** med röd ram-feedback
- ✅ **Navigation** mellan alla moduler
- ✅ **Mock-data** för realistisk upplevelse
- ✅ **Dialoger** för alla åtgärder (betalning, bokning, etc.)
- ✅ **Badge-notifikationer** (obetalda fakturor)

### **Modulspecifika funktioner**
- **Anslagstavla**: Lista + detaljvy med datum och bilagor
- **Bokning**: Resurslista + tidsbokning med bekräftelse
- **Bibliotek**: Dokumentlista + nedladdning (mock)
- **Fakturor**: Lista med status + detaljvy med betalknapp
- **Community**: Forum med avatar + reply-funktion
- **Mitt hem**: Kontraktsinfo + serviceärenden med status
- **Erbjudanden**: Kategoriserade erbjudanden + externa länkar

## 🔧 Utveckling

### **Linting & TypeScript**
```bash
npx expo install --fix  # Fixa version-konflikter
```

### **Lägg till nya moduler**
1. Skapa JSON-data i `src/data/`
2. Lägg till hook i `src/hooks/useData.ts`
3. Skapa screen i `src/screens/`
4. Uppdatera navigation i `src/navigation/AppNavigator.tsx`

### **Byta logotyp**
1. Lägg PNG-fil i `assets/branding/kenhomes_logo.png`
2. Starta om Metro: `npx expo start --clear`

## 📱 Kompatibilitet

- ✅ **Android** 5.0+ (API 21+)
- ✅ **iOS** 11.0+
- ✅ **Webb** (via Expo Web)
- ✅ **Expo Go** för snabb testning

## 🎨 Branding

### **Färger**
- **Primär**: `#1E3233` (mörk grönblå)
- **Sekundär**: `#FFD700` (guld)
- **Interaktion**: `#fd2d00` (röd ram)
- **Bakgrund**: `#FFFFFF` (vit)
- **Kort**: `#F1F3F4` (ljusgrå)

### **Typografi**
- **Headers**: Bold, stor storlek
- **Body**: Regular, läsbar storlek
- **Badges**: Små, fetstil

## 📄 Licens

Detta projekt är en utbildnings- och demonstrationsklon av AVY:s Boende-app för KENHOMES. 
Respekterar AVY:s upphovsrätt och använder endast egen branding och innehåll.

---

**🏠✨ KENHOMES - Din kompletta boendeassistent! ✨🏠**
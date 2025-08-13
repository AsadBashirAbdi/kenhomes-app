# 🏠 KENHOMES Startguide

## 🚀 Snabbstart (Automatiskt med Android Emulator)

### Första gången:
1. **Dubbelklicka på `run.command`** i KenHomesApp-mappen
2. **macOS säkerhet:** Om du får varning om "okänd utvecklare":
   - Högerklicka på `run.command`
   - Välj "Öppna"
   - Klicka "Öppna" i dialogrutan
3. **Skriptet kör automatiskt:**
   - `npm install` (installerar dependencies)
   - Kontrollerar om Android emulator (Pixel_7) redan körs
   - Startar emulator om den inte körs (eller använder befintlig)
   - Väntar 5-20 sekunder beroende på emulator-status
   - Rensar alla utvecklingsportar (8081, 8082, 19000-19002)
   - `npx expo start --android --clear --port 8081` (öppnar appen i emulatorn)

### Framöver:
- **Dubbelklicka bara på `run.command`** 
- Emulator + appen startar automatiskt!
- **Första gången emulator startar kan ta 1-2 minuter**

---

## 📱 Använda KENHOMES på mobil

När `run.command` körs ser du QR-kod i terminalen:

### Expo Go (Rekommenderat):
1. **Installera Expo Go** från App Store/Google Play
2. **Öppna Expo Go**
3. **Scanna QR-koden** från terminalen
4. **KENHOMES laddar** automatiskt på din telefon!

### Alternativ:
- **Webb:** Tryck `w` i terminalen → öppnas i webbläsare
- **Android emulator:** Tryck `a` i terminalen
- **iOS simulator:** Tryck `i` i terminalen (endast Mac)

---

## 🔧 Manuell start (om skriptet inte fungerar)

```bash
cd "/Users/asadabdi/Desktop/Avy - Boende appen/KenHomesApp"
npm install
npx expo start --clear
```

---

## 🎯 Vad du ska se

### I terminalen:
```
🏠✨ KENHOMES PROTOTYP STARTAR...
📦 Installerar dependencies...
🧹 Rensar Expo cache...
🚀 Startar KENHOMES i utvecklingsläge...

▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄
█ ▄▄▄▄▄ █ QR-KOD HÄR █ ▄▄▄▄▄ █
...
```

### I KENHOMES appen:
- **Header:** KenHomes logotyp + guld text
- **Välkomsttext:** "Välkommen! Vad vill du göra idag?"
- **4 huvudfunktioner:** Anslagstavla, Bokning, Bibliotek, Fakturor
- **Klickbara kort:** Röd ram (#fd2d00) när du trycker
- **Footer:** "✅ KENHOMES PROTOTYP AKTIV"

---

## 🛠 Felsökning

### Problem: "Okänd utvecklare" varning
**Lösning:**
1. Högerklicka på `run.command`
2. Välj "Öppna"
3. Klicka "Öppna" i säkerhetsdialogen

### Problem: Android emulator startar inte
**Lösning:**
1. Öppna Android Studio
2. Gå till Tools → AVD Manager
3. Kontrollera att "Pixel_7" finns och fungerar
4. Om den inte finns, skapa en ny AVD med det namnet

### Problem: "Android SDK emulator hittades inte"
**Lösning:**
```bash
# Kontrollera att Android SDK är installerat:
ls ~/Library/Android/sdk/emulator/emulator
```
Om filen saknas, installera Android Studio och SDK.

### Problem: npm install misslyckas
**Lösning:**
```bash
cd "/Users/asadabdi/Desktop/Avy - Boende appen/KenHomesApp"
rm -rf node_modules
npm install
```

### Problem: Port-konflikter ("Port 8081 is running...")
**Automatisk lösning:**
- `run.command` rensar automatiskt alla utvecklingsportar (8081, 8082, 19000-19002)
- Skriptet startar alltid på standardport 8081

**Manuell lösning (om det fortfarande händer):**
```bash
# Döda alla processer på utvecklingsportarna
lsof -ti:8081 | xargs kill -9 2>/dev/null || true
lsof -ti:8082 | xargs kill -9 2>/dev/null || true
npx expo start --android --clear --port 8081
```

### Problem: Appen öppnas inte i emulatorn
**Lösning:**
1. Vänta tills emulatorn är helt startad (kan ta 1-2 min första gången)
2. Stäng terminalen och kör `run.command` igen
3. Alternativt: kör manuellt `npx expo start` och tryck `a` för Android

### Problem: Emulator är långsam
**Tips:**
- Stäng andra appar för mer RAM
- I Android Studio → AVD Manager → Edit AVD → Advanced → öka RAM till 4GB
- Aktivera Hardware Acceleration i systeminställningar

---

## 📁 Projektstruktur

```
KenHomesApp/
├── run.command          ← DUBBELKLICKA HÄR
├── package.json         ← Expo konfiguration
├── App.tsx             ← Huvud-app fil
├── TestApp.tsx         ← KENHOMES komponenter
├── src/
│   ├── components/     ← UI komponenter
│   ├── styles/         ← Färger och tema
│   └── utils/          ← AVY data
├── assets/
│   └── branding/       ← Logotyp (lägg kenhomes_logo.png här)
└── docs/              ← Dokumentation
```

---

## ⚡ Snabbtips

- **Snabbt test:** Dubbelklicka `run.command` → Scanna QR → Klicka på kort
- **Stäng server:** Stäng terminal-fönstret
- **Ny start:** Dubbelklicka `run.command` igen
- **Webb-test:** Öppna `http://localhost:19006` efter start

---

*🏠✨ KENHOMES PROTOTYP - Redo för testning! ✨🏠*

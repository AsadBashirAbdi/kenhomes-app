# 🏠 KENHOMES Logotyp Guide

## Byta logotyp

### 1. Ladda upp din logga
Placera din logotyp här:
```
assets/branding/kenhomes_logo.png
```

**Rekommendationer:**
- **Format:** PNG med transparent bakgrund
- **Storlek:** 512x512 pixlar (eller liknande kvadratisk storlek)
- **Filnamn:** Exakt `kenhomes_logo.png`

### 2. Starta om Metro
Om bilden inte uppdateras automatiskt:
1. Stoppa Expo server (Ctrl+C i terminalen)
2. Kör: `npx expo start --clear`

### 3. Fallback-beteende
Om logotypen inte finns eller inte kan laddas:
- Visas en 🏠 emoji som placeholder
- Appen fungerar normalt utan krascher

## Teknisk implementation

### Kod-referens
Logotypen laddas i `TestApp.tsx`:

```typescript
// Försöker ladda logotyp
<Image
  source={require('./assets/branding/kenhomes_logo.png')}
  style={{width: 36, height: 36, borderRadius: 8}}
  resizeMode="contain"
/>
```

### Anpassa storlek
För att ändra logotypens storlek, uppdatera `styles.logo` i `TestApp.tsx`:

```typescript
logo: {
  width: 48,        // Ändra bredd
  height: 48,       // Ändra höjd
  borderRadius: 8,  // Rundade hörn
},
```

## KENHOMES Färgtema

### Huvudfärger
- **Primär:** `#1E3233` (Dark Teal)
- **Sekundär:** `#FFD700` (Gold)
- **Interaktion:** `#fd2d00` (Röd ram vid tryck/focus)

### Användning
- **Header bakgrund:** Primärfärg (#1E3233)
- **Logotyp + titel:** Sekundärfärg (#FFD700)
- **Interaktionsram:** Röd (#fd2d00) vid tryck/hover/focus

### Redigera färger
Uppdatera `src/styles/theme.ts` för att ändra färgschema:

```typescript
export const theme = {
  colors: {
    bg: '#1E3233',      // Header bakgrund
    accent: '#FFD700',  // Logotyp och accenter
    outline: '#fd2d00', // Interaktionsram
    // ...andra färger
  }
};
```

## Kvalitetskontroll

### Checka att logotypen fungerar:
1. **Webb:** Öppna `http://localhost:19006`
2. **Mobil:** Scanna QR-kod med Expo Go
3. **Kontrollera:** Logotyp visas i header bredvid "KenHomes"

### Felsökning

**Problem:** Logotyp visas inte
- **Kontrollera:** Filnamnet är exakt `kenhomes_logo.png`
- **Kontrollera:** Filen ligger i `assets/branding/`
- **Lösning:** Starta om med `npx expo start --clear`

**Problem:** Logotyp ser suddig ut
- **Kontrollera:** Bilden är minst 72x72 pixlar
- **Rekommendation:** Använd 512x512 för bästa kvalitet

**Problem:** Metro kan inte hitta filen
- **Kontrollera:** Ingen mellanslag eller specialtecken i filnamnet
- **Lösning:** Döp om till exakt `kenhomes_logo.png`

---

## 🎨 Design Guidelines

### Logotyp i kontext
- **Placering:** Överst i appen, bredvid "KenHomes" text
- **Bakgrund:** Dark Teal (#1E3233)
- **Storlek:** 36x36 pixlar (standard)
- **Stil:** Rundade hörn (8px radius)

### Varumärkesintegration
Logotypen är integrerad med KENHOMES visuella identitet:
- Följer samma designspråk som resten av appen
- Komplementerar färgschemat
- Skalbar för olika skärmstorlekar

---

*Senast uppdaterad: 2025-08-13*  
*KENHOMES Prototyp v1.0*

#!/bin/bash

# 🏠 KENHOMES Automatisk Start med Android Emulator
# Dubbelklicka för att starta emulatorn och appen automatiskt

echo "🏠✨ KENHOMES PROTOTYP STARTAR MED ANDROID EMULATOR..."
echo "========================================================"

# Navigera till KenHomesApp-mappen (där skriptet ligger)
cd "$(dirname "$0")"
echo "📁 Arbetsmapp: $(pwd)"

# Kontrollera att vi har package.json
if [ ! -f "package.json" ]; then
    echo "❌ Fel: package.json hittades inte i denna mapp"
    echo "   Kontrollera att skriptet ligger i KenHomesApp-mappen"
    read -p "Tryck Enter för att avsluta..."
    exit 1
fi

# Kontrollera att Android SDK finns
ANDROID_SDK_PATH="$HOME/Library/Android/sdk"
EMULATOR_PATH="$ANDROID_SDK_PATH/emulator/emulator"

if [ ! -f "$EMULATOR_PATH" ]; then
    echo "❌ Fel: Android SDK emulator hittades inte på: $EMULATOR_PATH"
    echo "   Kontrollera att Android Studio är installerat och SDK är konfigurerat"
    read -p "Tryck Enter för att avsluta..."
    exit 1
fi

echo ""
echo "📦 Installerar dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ npm install misslyckades"
    read -p "Tryck Enter för att avsluta..."
    exit 1
fi

echo ""
echo "🤖 Kontrollerar Android emulator (Pixel_7)..."

# Kontrollera om emulatorn redan körs
if adb devices | grep -q "emulator.*device"; then
    echo "   ✅ Emulator är redan igång och redo!"
else
    echo "   Startar emulator... (kan ta 30-60 sekunder första gången)"
    # Starta emulatorn i bakgrunden
    "$EMULATOR_PATH" -avd Pixel_7 &
    EMULATOR_PID=$!
    echo "   Emulator startad med PID: $EMULATOR_PID"
fi

echo ""
# Justera väntetid baserat på om emulator redan körde
if adb devices | grep -q "emulator.*device"; then
    echo "⏳ Väntar 5 sekunder för emulator-stabilisering..."
    for i in {5..1}; do
        echo "   Väntar... $i sekunder kvar"
        sleep 1
    done
else
    echo "⏳ Väntar 20 sekunder så att emulatorn hinner starta..."
    for i in {20..1}; do
        echo "   Väntar... $i sekunder kvar"
        sleep 1
    done
fi

echo ""
echo "🧹 Stoppar gamla processer och förbereder ren start..."
# Stoppa eventuella gamla Expo/Metro processer för att undvika port-konflikter
echo "   Stänger gamla Expo-processer..."
pkill -f "expo start" || true
pkill -f "metro" || true
echo "   Rensar alla utvecklingsportar..."
lsof -ti:8081 | xargs kill -9 2>/dev/null || true
lsof -ti:8082 | xargs kill -9 2>/dev/null || true
lsof -ti:19000 | xargs kill -9 2>/dev/null || true
lsof -ti:19001 | xargs kill -9 2>/dev/null || true
sleep 2
echo "   ✅ Alla portar rensade!"

echo ""
echo "📱 KENHOMES kommer att öppnas automatiskt i emulatorn!"
echo ""
echo "🔍 Loggar visas nedan:"
echo "========================================================"

echo "   Startar Expo på standardport 8081..."
# Starta Expo med Android-målet direkt på standardporten
npx expo start --android --clear --port 8081

echo ""
echo "========================================================"
echo "⏹️  Stäng detta fönster för att stoppa både appen och emulatorn"
echo ""

# Håll terminalen öppen så användaren kan se output
wait
# ⚡ Hızlı Başlangıç

## 🚀 3 Adımda Oyunu Başlat

### 1️⃣ Bağımlılıkları Yükle

```bash
npm install
```

### 2️⃣ iOS için (macOS'ta)

```bash
cd ios && pod install && cd ..
npm run ios
```

### 3️⃣ Android için

```bash
npm run android
```

## 🎮 Oyunu Oyna

1. **Ekrana Dokun**: Dinozorlar düşecek
2. **Aynı Renkleri Birleştir**: İki aynı dinozor = bir üst seviye
3. **Kırmızı Çizgiyi Geçme**: Oyun biter!

## 📊 Oyun Kuralları

- 🥚 Seviye 1 → 🦴 Seviye 10
- Her birleşme = Puan
- Büyük dinozorlar = Daha fazla puan
- Hedef: En yüksek skoru yap!

## 🔥 Özellikler

✅ Gerçekçi fizik motoru  
✅ 10 farklı dinozor  
✅ Skor sistemi  
✅ Pause/Resume  
✅ En yüksek skor kaydı  

## 💻 Geliştirme Komutları

```bash
# Metro başlat
npm start

# iOS
npm run ios

# Android
npm run android

# Lint
npm run lint

# Test
npm test
```

## 🆘 Hata mı Aldın?

```bash
# Her şeyi temizle ve yeniden başla
rm -rf node_modules
rm -rf ios/Pods
npm install
cd ios && pod install && cd ..
npm start -- --reset-cache
```

## 🎯 Teknoloji Stack

- **React Native 0.73** - Framework
- **TypeScript** - Type Safety
- **Matter.js** - Fizik Motoru
- **AsyncStorage** - Veri Saklama

---

**İyi Eğlenceler! 🦖🎮**


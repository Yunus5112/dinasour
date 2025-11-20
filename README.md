# 🦖 Dinosaur Merge Game

React Native ile geliştirilmiş, yukarıdan dinozorların düştüğü ve aynı seviye dinozorlar birleşince evrimleşen eğlenceli bir oyun!

## 🎮 Oyun Mekaniği

- Yukarıdan dinozorlar düşer
- Ekrana dokunarak dinozorların düşme pozisyonunu belirlersiniz
- Aynı seviye dinozorlar birbirine çarptığında birleşir ve bir üst seviyeye evrimleşir
- 10 farklı dinozor seviyesi vardır (🥚 → 🦎 → 🦖 → 🦕 → ... → 🦴)
- Dinozorlar kırmızı ölüm çizgisini geçerse oyun biter
- En yüksek skoru yapmaya çalışın!

## 🚀 Kurulum

### Gereksinimler

- Node.js (>= 18)
- React Native geliştirme ortamı
- iOS için: Xcode ve CocoaPods
- Android için: Android Studio ve JDK

### Adımlar

1. **Bağımlılıkları yükleyin:**

```bash
npm install
# veya
yarn install
```

2. **iOS için (sadece macOS):**

```bash
cd ios
pod install
cd ..
```

3. **Uygulamayı çalıştırın:**

**iOS:**
```bash
npm run ios
# veya
yarn ios
```

**Android:**
```bash
npm run android
# veya
yarn android
```

## 📁 Proje Yapısı

```
src/
├── components/          # UI bileşenleri
│   ├── Dinosaur.tsx    # Dinozor render bileşeni
│   ├── GameBoard.tsx   # Ana oyun alanı
│   ├── ScoreBoard.tsx  # Skor gösterimi
│   ├── NextDinosaur.tsx # Sonraki dinozor preview
│   └── DeathLine.tsx   # Ölüm çizgisi
├── engine/             # Oyun motoru
│   ├── PhysicsEngine.ts      # Matter.js fizik motoru
│   ├── CollisionDetector.ts  # Çarpışma tespiti
│   └── MergeLogic.ts         # Birleşme mantığı
├── screens/            # Ekranlar
│   └── GameScreen.tsx  # Ana oyun ekranı
├── types/              # TypeScript tipleri
│   └── index.ts
├── utils/              # Yardımcı fonksiyonlar
│   ├── constants.ts    # Sabitler ve dinozor seviyeleri
│   └── helpers.ts      # Yardımcı fonksiyonlar
└── App.tsx             # Ana uygulama

```

## 🔧 Teknolojiler

- **React Native 0.73** - Mobil framework
- **TypeScript** - Tip güvenliği
- **Matter.js** - Fizik motoru (yerçekimi, çarpışma)
- **React Native Gesture Handler** - Touch yönetimi
- **React Native Reanimated** - Performanslı animasyonlar
- **AsyncStorage** - Yerel veri saklama (en yüksek skor)

## 🎯 Özellikler

- ✅ Gerçekçi fizik simülasyonu
- ✅ 10 farklı dinozor seviyesi
- ✅ Skor sistemi
- ✅ En yüksek skor kaydı
- ✅ Pause/Resume özelliği
- ✅ Game Over kontrolü
- ✅ Smooth animasyonlar
- ✅ Touch kontrolleri

## 🎨 Dinozor Seviyeleri

| Seviye | Emoji | Renk | Skor |
|--------|-------|------|------|
| 1 | 🥚 | Açık Yeşil | 1 |
| 2 | 🦎 | Yeşil | 3 |
| 3 | 🦖 | T-Rex | 6 |
| 4 | 🦕 | Brachiosaurus | 10 |
| 5 | 🐊 | Timsah | 15 |
| 6 | 🐉 | Ejder | 21 |
| 7 | 🦂 | Akrep | 28 |
| 8 | 🦗 | Çekirge | 36 |
| 9 | 🐲 | Ejderha | 45 |
| 10 | 🦴 | Kemik | 55 |

## 🔮 Gelecek Geliştirmeler

- [ ] Ses efektleri
- [ ] Parçacık efektleri (birleşme animasyonları)
- [ ] Haptic feedback
- [ ] Daha fazla dinozor seviyesi
- [ ] Power-up'lar
- [ ] Online liderlik tablosu
- [ ] Farklı oyun modları
- [ ] Achievements (başarımlar)

## 🐛 Bilinen Sorunlar

- Çok fazla dinozor biriktiğinde performans düşebilir (optimizasyon gerekebilir)
- Bazı durumlarda çarpışma tespiti hassasiyeti ayarlanabilir

## 📝 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 🤝 Katkıda Bulunma

Pull request'ler kabul edilir. Büyük değişiklikler için lütfen önce bir issue açarak neleri değiştirmek istediğinizi tartışın.

## 👨‍💻 Geliştirici

React Native & Matter.js ile geliştirildi ❤️

---

**Eğlenceli oyunlar! 🦖**


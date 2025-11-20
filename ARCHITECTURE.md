# 🏗️ Proje Mimarisi

## 📐 Genel Yapı

Bu proje **Clean Architecture** ve **Component-Based Design** prensiplerine göre tasarlanmıştır.

## 🗂️ Klasör Yapısı

```
dinasour/
│
├── src/                          # Ana kaynak kodları
│   ├── components/               # UI Bileşenleri
│   │   ├── Dinosaur.tsx         # Tekil dinozor render
│   │   ├── GameBoard.tsx        # Ana oyun alanı + game loop
│   │   ├── NextDinosaur.tsx     # Sonraki dinozor preview
│   │   ├── ScoreBoard.tsx       # Skor gösterimi
│   │   └── DeathLine.tsx        # Ölüm çizgisi görseli
│   │
│   ├── engine/                   # Oyun Motoru (Business Logic)
│   │   ├── PhysicsEngine.ts     # Matter.js wrapper, fizik simülasyonu
│   │   ├── CollisionDetector.ts # Çarpışma tespiti ve merge kontrolü
│   │   └── MergeLogic.ts        # Birleşme kuralları ve hesaplamaları
│   │
│   ├── screens/                  # Ekranlar
│   │   └── GameScreen.tsx       # Ana oyun ekranı + state yönetimi
│   │
│   ├── types/                    # TypeScript tip tanımları
│   │   └── index.ts             # Tüm interface'ler
│   │
│   ├── utils/                    # Yardımcı fonksiyonlar
│   │   ├── constants.ts         # Sabitler (dinozor seviyeleri, boyutlar)
│   │   └── helpers.ts           # Utility fonksiyonlar
│   │
│   └── App.tsx                   # Root component
│
├── android/                      # Android native kodu
├── ios/                          # iOS native kodu
└── [config files]               # Babel, Metro, TypeScript, vs.
```

## 🎯 Katmanlar

### 1. **Presentation Layer** (UI)
- `components/`: Görsel bileşenler
- `screens/`: Ekran seviyesi bileşenler
- **Sorumluluk**: Render ve kullanıcı etkileşimi

### 2. **Business Logic Layer** (Engine)
- `engine/`: Oyun mantığı
- **Sorumluluk**: Fizik, çarpışma, birleşme kuralları

### 3. **Data Layer** (Types & Utils)
- `types/`: Veri yapıları
- `utils/`: Sabitler ve yardımcılar
- **Sorumluluk**: Veri modelleri ve yardımcı fonksiyonlar

## 🔄 Veri Akışı

```
User Input (Touch)
    ↓
GameBoard Component
    ↓
PhysicsEngine.createDinosaurBody()
    ↓
Game Loop (requestAnimationFrame)
    ↓
PhysicsEngine.update() → Matter.js simulation
    ↓
CollisionDetector.detectMerges()
    ↓
MergeLogic.merge()
    ↓
State Update (setDinosaurs)
    ↓
Re-render Dinosaur Components
```

## 🎮 Oyun Döngüsü (Game Loop)

**GameBoard.tsx** içinde çalışan game loop:

```typescript
1. requestAnimationFrame ile 60 FPS hedefi
2. PhysicsEngine.update(delta) → Matter.js günceller
3. Dinozor pozisyonlarını güncelle
4. Ölüm çizgisi kontrolü
5. Çarpışma tespiti
6. Merge işlemleri
7. State güncelleme
8. Component re-render
9. Tekrar 1. adıma dön
```

## 🧩 Bileşen Hiyerarşisi

```
App
└── GameScreen
    ├── ScoreBoard
    ├── NextDinosaur
    └── GameBoard
        ├── DeathLine
        └── Dinosaur (multiple)
```

## 🔌 Harici Kütüphaneler

| Kütüphane | Amaç | Kullanım Yeri |
|-----------|------|---------------|
| **matter-js** | Fizik motoru | `engine/PhysicsEngine.ts` |
| **@react-native-async-storage** | Skor saklama | `screens/GameScreen.tsx` |
| **react-native-gesture-handler** | Touch events | `components/GameBoard.tsx` |
| **react-native-reanimated** | Animasyonlar | Future use |

## 🎨 State Yönetimi

**Local State (useState & useRef)**

- `GameScreen.tsx`: Oyun durumu, skor, bestScore
- `GameBoard.tsx`: Dinozorlar, drop kontrolü
- **Neden Global State Yok?**: 
  - Oyun tek ekran
  - State basit ve izole
  - Performance için local state daha iyi

## 🚀 Performans Optimizasyonları

1. **Physics Engine**:
   - Native thread'de çalışabilir (Matter.js)
   - Frame skip ile optimize edilmiş update

2. **Rendering**:
   - Sadece değişen dinozorlar re-render
   - `React.memo` kullanılabilir (future)

3. **Memory Management**:
   - Birleşen dinozorlar hemen temizlenir
   - Body'ler Matter.World'den remove edilir

## 🔮 Genişletilebilirlik

### Yeni Dinozor Seviyesi Eklemek:

```typescript
// src/utils/constants.ts
export const DINOSAUR_LEVELS: DinosaurLevel[] = [
  // ... mevcut seviyeler
  { level: 11, radius: 70, color: '#FF5722', emoji: '🔥', score: 66 },
];
```

### Yeni Özellik Eklemek:

1. **Power-ups**: `engine/PowerUpManager.ts` oluştur
2. **Ses**: `utils/SoundManager.ts` ekle
3. **Animations**: `react-native-reanimated` kullan

### Yeni Oyun Modu:

```typescript
// screens/TimeAttackScreen.tsx
// screens/EndlessScreen.tsx
```

## 🧪 Test Stratejisi

### Unit Tests (Future):
- `engine/` klasörü için izole testler
- `utils/helpers.ts` için pure function testleri

### Integration Tests:
- Fizik + Çarpışma + Merge entegrasyonu

### E2E Tests:
- Detox ile oyun akışı testleri

## 📊 Performans Metrikleri

**Hedefler**:
- 60 FPS sabit frame rate
- < 100ms touch response time
- < 50MB RAM kullanımı (50 dinozor ile)

**Şuanki Durum**:
- ✅ 60 FPS (az dinozor ile)
- ✅ Instant touch response
- ⚠️ Optimize edilebilir (çok dinozor durumunda)

## 🔒 Güvenlik

- AsyncStorage kullanımı (local, güvenli)
- No API calls (offline oyun)
- No sensitive data

## 📝 Kodlama Standartları

- **TypeScript**: Strict mode
- **ESLint**: React Native standartları
- **Prettier**: Code formatting
- **Naming Convention**:
  - Components: PascalCase
  - Functions: camelCase
  - Constants: UPPER_SNAKE_CASE
  - Files: PascalCase (components), camelCase (utils)

## 🎓 Öğrenme Kaynakları

Bu projeyi anlamak için öğrenilmesi gerekenler:

1. **React Native Basics**: Component, State, Props
2. **TypeScript**: Interfaces, Types
3. **Matter.js**: Bodies, World, Engine, Collision
4. **Game Loop**: requestAnimationFrame
5. **Physics**: Gravity, Collision Detection, Rigid Bodies

---

**Bu mimari, oyunu scale etmeye, maintain etmeye ve yeni özellikler eklemeye uygun şekilde tasarlanmıştır.**

